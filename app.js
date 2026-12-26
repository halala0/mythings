(()=>{var Xo=null,Yn=null,fm=0;function pm(){return Xo||(Xo=new Promise((i,e)=>{if(window.textWorker){i(window.textWorker);return}let t=document.createElement("script");t.src="ai/text.js",t.onload=()=>i(window.textWorker),t.onerror=()=>{Xo=null,e(Error("OCR unavailable"))},document.head.append(t)})),Xo}function mm(i,e){return new Date(Date.UTC(i,e,0)).getUTCDate()}function Br(i,{allowYearMonth:e=!1}={}){let t=String(i??"").trim(),n=t.match(/(?:^|[^\d])(20\d{2})[-/.年](\d{1,2})[-/.月](\d{1,2})日?(?!\d)|(?:^|[^\d])(20\d{2})(\d{2})(\d{2})(?!\d)/);if(n){let[s,r,o]=n[1]?n.slice(1,4):n.slice(4,7),a=`${s}-${r.padStart(2,"0")}-${o.padStart(2,"0")}`,l=new Date(a);return Number.isFinite(+l)&&l.toISOString().startsWith(a)?a:""}if(e){let s=t.match(/(?:^|[^\d])(20\d{2})[-/.年](\d{1,2})月?(?!\d)/);if(s){let r=Number(s[1]),o=Number(s[2]);if(o>=1&&o<=12){let a=mm(r,o);return`${r}-${String(o).padStart(2,"0")}-${String(a).padStart(2,"0")}`}}}return""}var gm=[["\u6570\u7801",/耳机|音箱|相机|电脑|手机|平板|键盘|鼠标|充电|硬盘|路由器|手柄|手表|显示|镜头|麦克风/],["\u7F8E\u5986",/乳液|精华|口红|防晒|面霜|香水|洁面|粉饼|眼霜|面膜|护手霜|化妆/],["\u836F\u54C1",/胶囊|药片|药膏|颗粒剂?|维生素|创可贴|滴眼液|口服液|退烧|感冒/],["\u65E5\u7528",/毛巾|水杯|钥匙|背包|雨伞|收纳|牙刷|洗发|沐浴|纸巾|保温杯|水壶/]];function xm(i){let e={},t=String(i??"").normalize("NFKC").split(/\r?\n/);for(let n of t){let s=n.trim();if(!s)continue;let r=s.replace(/\s+/g,""),o=r.match(/^(?:物品名称|产品名称|商品名称|品名|物品名|ITEM|PRODUCTNAME)[:：]?([\u4e00-\u9fffA-Za-z0-9·()\-]{2,40})$/i),a=r.match(/^(?:存放位置|收纳位置|存放地点|位置|LOCATION)[:：]?([\u4e00-\u9fffA-Za-z0-9·层号()\-]{2,50})$/i),l=r.match(/^(?:分类|类别)[:：]?(数码|美妆|日用|药品|其他)$/);if(o&&(e.item=o[1]),a&&(e.loc=a[1].replace(/抽居/g,"\u62BD\u5C49")),l&&(e.cat=l[1]),/^(?:生产日期|制造日期|出厂日期|MFG|MFD|PRO|PRODUCTIONDATE)/i.test(r))continue;let c=r.match(/(?:购买日期|购买时间|购入日期|购入时间|PURCHASEDATE|DATEOFPURCHASE)[:：.]?(.+)$/i);if(c&&!e.buy){let h=Br(c[1],{allowYearMonth:!1});h&&(e.buy=h)}let u=r.match(/(?:到期日期|到期时间|到期日|有效期至|有效期限至|限用日期|保质期至|失效日期|EXPIRYDATE|EXPIRATIONDATE|EXPIRY|EXP|USEBY|BESTBEFORE)[:：.]?(.+)$/i);if(u&&!e.end){let h=Br(u[1],{allowYearMonth:!0});h&&(e.end=h)}}if(e.buy&&e.end&&e.buy>e.end&&(delete e.buy,delete e.end),!e.cat&&e.item){for(let[n,s]of gm)if(s.test(e.item)){e.cat=n;break}}return e}async function _m(i){let t=i.naturalWidth||i.width,n=i.naturalHeight||i.height,s=Math.min(1,1200/Math.max(t,n,1)),r=document.createElement("canvas");r.width=Math.max(1,Math.round(t*s)),r.height=Math.max(1,Math.round(n*s));let o=r.getContext("2d");return o.fillStyle="white",o.fillRect(0,0,r.width,r.height),o.drawImage(i,0,0,r.width,r.height),(await new Promise(l=>r.toBlob(l,"image/png"))).arrayBuffer()}function Hh(i,e,t,n){if(!Yn){let r=URL.createObjectURL(i);Yn=new Worker(r),URL.revokeObjectURL(r)}let s=++fm;return new Promise((r,o)=>{let a=()=>{Yn?.terminate(),Yn=null},l=()=>u({}),c=setTimeout(()=>{a(),u(null,Error("OCR timeout"))},25e3);function u(d,f){clearTimeout(c),n?.removeEventListener("abort",l),Yn&&(Yn.onmessage=null,Yn.onerror=null),f?o(f):r(d)}if(n?.aborted){u({});return}n?.addEventListener("abort",l,{once:!0}),Yn.onmessage=({data:d})=>{d.id&&d.id!==s||(d.error?(a(),u(null,Error(d.error))):u(xm(d.text)))},Yn.onerror=d=>{a(),u(null,Error(d.message||"OCR worker error"))};let h=e.slice(0);Yn.postMessage({id:s,buffer:h,psm:t},[h])})}async function Vh(i,e){let[t,n]=await Promise.all([pm(),_m(i)]);if(e?.aborted)return{};let s=await Hh(t,n,"6",e);return e?.aborted||Object.keys(s).length>0?s:Hh(t,n,"11",e)}var $h={};for(let[i,e]of Object.entries({\u6570\u7801:"481\u78C1\u5E26 482\u5F55\u97F3\u673A 485\u5149\u76D8\u673A 487\u624B\u673A 508\u952E\u76D8 527\u53F0\u5F0F\u7535\u8111 528\u7535\u8BDD 530\u7535\u5B50\u949F 531\u7535\u5B50\u624B\u8868 590\u638C\u4E0A\u7535\u8111 592\u786C\u76D8 598\u5BB6\u5EAD\u5F71\u9662 605\u97F3\u4E50\u64AD\u653E\u5668 613\u6E38\u620F\u624B\u67C4 620\u7B14\u8BB0\u672C\u7535\u8111 622\u955C\u5934\u76D6 632\u97F3\u7BB1 650\u9EA6\u514B\u98CE 662\u8C03\u5236\u89E3\u8C03\u5668 664\u663E\u793A\u5668 673\u9F20\u6807 681\u7B14\u8BB0\u672C\u7535\u8111 713\u590D\u5370\u673A 732\u76F8\u673A 742\u6253\u5370\u673A 745\u6295\u5F71\u4EEA 754\u6536\u97F3\u673A 759\u76F8\u673A 761\u9065\u63A7\u5668 782\u663E\u793A\u5668 826\u79D2\u8868 848\u5F55\u97F3\u673A 851\u7535\u89C6\u673A 872\u4E09\u811A\u67B6",\u7F8E\u5986:"551\u7C89\u997C 584\u53D1\u5939 585\u53D1\u80F6 589\u5439\u98CE\u673A 629\u53E3\u7EA2 631\u4E73\u6DB2 711\u9999\u6C34 838\u9632\u6652\u971C 903\u5047\u53D1",\u836F\u54C1:"419\u521B\u53EF\u8D34 648\u836F\u7BB1 720\u836F\u74F6",\u65E5\u7528:"398\u7B97\u76D8 401\u624B\u98CE\u7434 402\u5409\u4ED6 409\u65F6\u949F 411\u56F4\u88D9 412\u5783\u573E\u6876 414\u80CC\u5305 417\u6C14\u7403 418\u5706\u73E0\u7B14 422\u6760\u94C3 429\u68D2\u7403 430\u7BEE\u7403 433\u6CF3\u5E3D 434\u6BDB\u5DFE 438\u70E7\u676F 440\u5564\u9152\u74F6 441\u5564\u9152\u676F 443\u56F4\u5634 445\u6CF3\u8863 446\u6587\u4EF6\u5939 447\u671B\u8FDC\u955C 453\u4E66\u67DC 455\u74F6\u76D6 457\u9886\u7ED3 459\u5185\u8863 462\u626B\u5E1A 463\u6C34\u6876 464\u76AE\u5E26\u6263 470\u8721\u70DB 473\u5F00\u7F50\u5668 474\u5F00\u886B 477\u5DE5\u5177\u7BB1 478\u7EB8\u7BB1 486\u5927\u63D0\u7434 488\u94FE\u6761 492\u6536\u7EB3\u7BB1 493\u62BD\u5C49\u67DC 502\u6728\u5C50 503\u6447\u9152\u58F6 504\u9A6C\u514B\u676F 505\u5496\u5561\u673A 507\u5BC6\u7801\u9501 512\u5F00\u74F6\u5668 514\u9774\u5B50 515\u5E3D\u5B50 518\u5934\u76D4 519\u7BB1\u5B50 521\u7096\u9505 526\u4E66\u684C 529\u7EB8\u5C3F\u88E4 533\u62B9\u5E03 534\u6D17\u7897\u673A 539\u5730\u57AB 543\u54D1\u94C3 544\u7096\u9505 545\u7535\u98CE\u6247 546\u7535\u5409\u4ED6 549\u4FE1\u5C01 550\u5496\u5561\u673A 558\u957F\u7B1B 559\u6298\u53E0\u6905 563\u94A2\u7B14 567\u5E73\u5E95\u9505 572\u9AD8\u811A\u676F 574\u9AD8\u5C14\u592B\u7403 579\u94A2\u7434 587\u9524\u5B50 588\u6D17\u8863\u7BEE 591\u624B\u5E15 593\u53E3\u7434 600\u6302\u94A9 604\u6C99\u6F0F 606\u71A8\u6597 608\u725B\u4ED4\u88E4 610T\u6064 611\u62FC\u56FE 615\u62A4\u819D 618\u6C64\u52FA 619\u706F\u7F69 630\u4FBF\u978B 633\u653E\u5927\u955C 635\u6307\u5357\u9488 638\u8FDE\u88E4\u889C 643\u9762\u5177 647\u91CF\u676F 651\u5FAE\u6CE2\u7089 655\u77ED\u88D9 658\u624B\u5957 659\u6405\u62CC\u7897 671\u5C71\u5730\u8F66 672\u5E10\u7BF7 679\u9879\u94FE 695\u6302\u9501 696\u753B\u7B14 697\u7761\u8863 700\u7EB8\u5DFE 709\u7B14\u888B 710\u5377\u7B14\u5200 719\u5B58\u94B1\u7F50 721\u6795\u5934 722\u4E52\u4E53\u7403 725\u6C34\u58F6 728\u5851\u6599\u888B 735\u96E8\u8863 737\u996E\u6599\u74F6 738\u82B1\u76C6 740\u7535\u94BB 748\u624B\u63D0\u5305 750\u88AB\u5B50 752\u7403\u62CD 760\u51B0\u7BB1 767\u6A61\u76AE 768\u6A44\u6984\u7403 769\u5C3A\u5B50 770\u8FD0\u52A8\u978B 771\u4FDD\u9669\u7BB1 772\u522B\u9488 774\u51C9\u978B 778\u79E4 783\u87BA\u4E1D 784\u87BA\u4E1D\u5200 786\u7F1D\u7EAB\u673A 790\u8D2D\u7269\u7BEE 793\u6D74\u5E3D 797\u7761\u888B 804\u6D17\u624B\u6DB2\u74F6 805\u8DB3\u7403 806\u889C\u5B50 809\u6C64\u7897 811\u53D6\u6696\u5668 813\u9505\u94F2 824\u56F4\u5DFE 828\u6EE4\u7F51 831\u6C99\u53D1 834\u897F\u88C5 836\u592A\u9633\u955C 837\u592A\u9633\u955C 840\u62D6\u628A 841\u536B\u8863 842\u6CF3\u8863 846\u53F0\u706F 849\u8336\u58F6 850\u6BDB\u7ED2\u718A 852\u7F51\u7403 859\u70E4\u9762\u5305\u673A 868\u6258\u76D8 869\u98CE\u8863 879\u96E8\u4F1E 882\u5438\u5C18\u5668 883\u82B1\u74F6 889\u5C0F\u63D0\u7434 890\u6392\u7403 892\u6302\u949F 893\u94B1\u5305 897\u6D17\u8863\u673A 898\u6C34\u74F6 899\u6C34\u58F6 902\u54E8\u5B50 906\u9886\u5E26 907\u9152\u74F6 909\u7092\u9505 910\u6728\u52FA 917\u6F2B\u753B\u4E66 921\u4E66\u7C4D 923\u76D8\u5B50 968\u676F\u5B50 999\u536B\u751F\u7EB8",\u5176\u4ED6:"928\u51B0\u6DC7\u6DCB 930\u9762\u5305 937\u897F\u5170\u82B1 938\u83DC\u82B1 943\u9EC4\u74DC 945\u751C\u6912 947\u8611\u83C7 948\u82F9\u679C 949\u8349\u8393 950\u6A59\u5B50 951\u67E0\u6AAC 953\u83E0\u841D 954\u9999\u8549 957\u77F3\u69B4 963\u62AB\u8428 966\u7EA2\u9152 967\u5496\u5561 987\u7389\u7C73"}))for(let t of e.split(" "))$h[parseInt(t,10)]={category:i,name:t.replace(/^\d+/,"")};var Gh={453:"\u4E66\u67DC",492:"\u6536\u7EB3\u7BB1",493:"\u62BD\u5C49\u67DC",495:"\u9910\u5177\u67DC",526:"\u4E66\u684C",532:"\u9910\u684C",553:"\u6587\u4EF6\u67DC",564:"\u5367\u5BA4",648:"\u836F\u7BB1",760:"\u51B0\u7BB1",831:"\u5BA2\u5385\u6C99\u53D1",885:"\u8863\u5E3D\u95F4",894:"\u8863\u67DC"},qo=null,nn=null,ym=0;function vm(){return qo||(qo=new Promise((i,e)=>{if(window.mythingsWorker){i(window.mythingsWorker);return}let t=document.createElement("script");t.src="ai/offline.js",t.onload=()=>i(window.mythingsWorker),t.onerror=()=>{qo=null,e(Error("\u6A21\u578B\u6587\u4EF6\u4E0D\u53EF\u7528"))},document.head.append(t)})),qo}function kr(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d",{willReadFrequently:!0})}function Yo(i,e,t){let n=kr(e),s=i.naturalWidth||i.width,r=i.naturalHeight||i.height,o=e/Math.max(s,r)*(t?1.12:1),a=t?s*o:e,l=t?r*o:e;n.fillStyle="white",n.fillRect(0,0,e,e),n.drawImage(i,(e-a)/2,(e-l)/2,a,l);let c=n.getImageData(0,0,e,e).data,u=e*e,h=new Float32Array(u*3);for(let d=0;d<3;d++){let f=[.485,.456,.406][d],g=[.229,.224,.225][d];for(let x=0;x<u;x++)h[x+d*u]=(c[x*4+d]/255-f)/g}return h}function Wh(i,e){let t=i.naturalWidth||i.width,n=i.naturalHeight||i.height,s=kr(t,n);if(s.drawImage(i,0,0),e){let d=kr(320),f=d.createImageData(320,320);for(let g=0;g<e.length;g++)f.data[g*4+3]=255*((e[g]-.08)/.84);d.putImageData(f,0,0),s.globalCompositeOperation="destination-in",s.drawImage(d.canvas,0,0,t,n)}let r=s.getImageData(0,0,t,n).data,o=t,a=n,l=0,c=0,u=0;for(let d=0;d<n;d++)for(let f=0;f<t;f++)r[(d*t+f)*4+3]>100&&(o=Math.min(o,f),a=Math.min(a,d),l=Math.max(l,f),c=Math.max(c,d),u++);if(u<t*n*.012||u>t*n*.98)return"";let h=kr(l-o+1,c-a+1);return h.drawImage(s.canvas,-o,-a),h.canvas}async function Xh(i,e,t){let n=++ym,s=kr(32);s.drawImage(i,0,0,32,32);let r=s.getImageData(0,0,32,32).data,o=0;for(let h=3;h<r.length;h+=4)r[h]<32&&o++;let a=o>80,c=a?(()=>{let h=Wh(i);return h&&e(h.toDataURL("image/webp",.94)),h||i})():i,u=await vm();if(!t?.aborted){if(!nn){let h=URL.createObjectURL(u);nn=new Worker(h),URL.revokeObjectURL(h)}return new Promise((h,d)=>{let f=()=>{nn?.terminate(),nn=null},g=()=>m(),x=setTimeout(()=>{f(),m(null,Error("\u5904\u7406\u8D85\u65F6"))},45e3);function m(M,b){clearTimeout(x),t?.removeEventListener("abort",g),nn&&nn._activeId===n&&(nn.onmessage=null,nn.onerror=null),b?d(b):h(M)}if(t?.aborted){m();return}t?.addEventListener("abort",g,{once:!0}),nn._activeId=n,nn.onerror=M=>{f(),m(null,Error(M.message||"Worker error"))};let p=[];nn.onmessage=({data:M})=>{if(M.id===n){if(M.error){f(),m(null,Error(M.error));return}if(M.mask){let b=Wh(i,M.mask);e(b?b.toDataURL("image/webp",.94):""),nn.postMessage({id:n,cls:Yo(b||i,224,!0)});return}if(M.scene){let[b,_]=M.ranked[0],T=_>=.55&&Gh[b]!==p[0]?.name?Gh[b]:"";m({items:p,location:T});return}for(let[b,_]of M.ranked){let T=$h[b];T&&_>=.38&&_>=M.ranked[0][1]*.6&&!p.some(v=>v.name===T.name)&&p.push({...T,score:_})}a?m({items:p}):nn.postMessage({id:n,scene:!0,cls:Yo(i,224,!1)})}},nn.postMessage(a?{id:n,cls:Yo(c,224,!0)}:{id:n,seg:Yo(i,320,!1)})})}}var Sn=["\u6570\u7801","\u7F8E\u5986","\u65E5\u7528","\u836F\u54C1","\u5176\u4ED6"],al=["\u5934\u6234\u5F0F\u8033\u673A","\u73AB\u7470\u9999\u6C34","\u590D\u53E4\u76F8\u673A","\u6E38\u620F\u624B\u67C4","\u8FD0\u52A8\u624B\u8868","\u5907\u7528\u94A5\u5319","\u65C5\u884C\u80CC\u5305","\u7EF4\u751F\u7D20 C"],cl=[0,1,0,0,0,2,2,3],Ls=["cabffc b7d8ff","ffc7dc ffdbc4","afd7ff 9ce7e6","d1c2fc f3ccf2","ffd395 ffcbad","fae5ac f9d9d3","aae2d3 bce9bc","bdcafb ddd4ff"],Ds=["prism","ice","rose","gold"],Ns=["\u8679\u5F69","\u51B0\u6676","\u73AB\u7470","\u9ED1\u91D1"],Qi=[{key:"normal",label:"\u6B63\u5E38",badge:"\u{1F7E2}",desc:"\u6B63\u5728\u4F7F\u7528\u6216\u5B58\u653E"},{key:"lent",label:"\u501F\u51FA",badge:"\u{1F7E1}",desc:"\u8BB0\u5F55\u501F\u7ED9\u8C01\u4E0E\u5F52\u8FD8\u65E5\u671F"},{key:"idle",label:"\u95F2\u7F6E",badge:"\u{1F535}",desc:"\u6682\u65F6\u4E0D\u7528"},{key:"used",label:"\u5DF2\u7528\u5B8C",badge:"\u26AA",desc:"\u4FDD\u7559\u5386\u53F2\u8BB0\u5F55"},{key:"archived",label:"\u5DF2\u5F52\u6863",badge:"\u{1F4E6}",desc:"\u6536\u5165\u5386\u53F2\u6536\u85CF\u518C"},{key:"lost",label:"\u627E\u4E0D\u5230",badge:"\u2753",desc:"\u6807\u8BB0\u9057\u5931\u7269\u54C1"}],qh=["\u{1F3E0}","\u{1F6CF}\uFE0F","\u{1F6CB}\uFE0F","\u{1F4DA}","\u{1F373}","\u{1F6AA}","\u{1F457}","\u{1F6C1}","\u{1F4E6}","\u{1F5C4}\uFE0F","\u{1F9F0}","\u{1F48A}"],Yh=[{value:0,label:"\u672A\u8BBE\u7F6E"},{value:3,label:"3 \u4E2A\u6708 (3M)"},{value:6,label:"6 \u4E2A\u6708 (6M)"},{value:9,label:"9 \u4E2A\u6708 (9M)"},{value:12,label:"12 \u4E2A\u6708 (12M)"},{value:18,label:"18 \u4E2A\u6708 (18M)"},{value:24,label:"24 \u4E2A\u6708 (24M)"}],Ps=[{key:"none",label:"\u4E0D\u91CD\u590D",rrule:""},{key:"daily",label:"\u6BCF\u5929",rrule:"FREQ=DAILY"},{key:"weekly",label:"\u6BCF\u5468",rrule:"FREQ=WEEKLY"},{key:"monthly",label:"\u6BCF\u6708",rrule:"FREQ=MONTHLY"},{key:"yearly",label:"\u6BCF\u5E74",rrule:"FREQ=YEARLY"}];function zr(i){return Ps.find(e=>e.key===i)||Ps[0]}function rl(i,e){if(!i||!e||e<=0)return"";let t=String(i).match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!t)return"";let n=Number(t[1]),s=Number(t[2])-1,r=Number(t[3]),o=n*12+s+Math.round(Number(e)),a=Math.floor(o/12),l=o%12,c=new Date(Date.UTC(a,l+1,0)).getUTCDate(),u=Math.min(r,c);return`${a}-${String(l+1).padStart(2,"0")}-${String(u).padStart(2,"0")}`}function ol(i,e){if(!i)return"";let t=Date.parse(i);return Number.isFinite(t)?new Date(t+e*864e5).toISOString().slice(0,10):""}function Kh(i,e,t=mt()){if(!e||e==="none")return"";let n=typeof i=="string"&&i.includes("T"),s=typeof i=="string"&&/^\d{4}-\d{2}-\d{2}/.test(i)?i.slice(0,10):t,r=n?i.slice(10):"T09:00",o=s;return e==="daily"?o=ol(s,1):e==="weekly"?o=ol(s,7):e==="monthly"?o=rl(s,1):e==="yearly"&&(o=rl(s,12)),o?o+r:""}function bm(i,e=30){let t=Number(i?.remindDays);return Number.isFinite(t)&&t>0?Math.min(365,Math.round(t)):Math.max(1,Number(e)||30)}function bt(i,e=30){let t=i?.end||"",n=Number(i?.paoMonths)||0,s=i?.opened&&i?.openedAt&&n>0?rl(i.openedAt,n):"",r="",o="";t&&s?s<=t?(r=s,o="pao"):(r=t,o="package"):s?(r=s,o="pao"):t&&(r=t,o="package");let a=bm(i,e),l=r?ol(r,-a):"";return{date:r,source:o,packageEnd:t,paoEnd:s,threshold:a,remindDate:l}}function Pi(i){return Qi.find(e=>e.key===i)||Qi[0]}function Us(i,e=30,t=mt()){let n=i.status||"normal",s=bt(i,e);if(n!=="used"&&n!=="archived"&&s.date){let o=Pt(s.date,t);if(o<0)return{key:"expired",label:s.source==="pao"?"\u5F00\u5C01\u5DF2\u8FC7\u671F":"\u5DF2\u8FC7\u671F",badge:"\u{1F534}",raw:n,exp:s};if(o<=s.threshold)return{key:"expiring",label:s.source==="pao"?"\u5F00\u5C01\u4E34\u671F":"\u5373\u5C06\u8FC7\u671F",badge:"\u{1F7E0}",raw:n,exp:s}}return{...Pi(n),raw:n,exp:s}}function Fs(){return[{id:"sp-bedroom",name:"\u5367\u5BA4",icon:"\u{1F6CF}\uFE0F",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-nightstand",name:"\u5E8A\u5934\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-bedroom",hasPhoto:!1,pins:[]},{id:"sp-vanity",name:"\u68B3\u5986\u53F0",icon:"\u{1F5C4}\uFE0F",parentId:"sp-bedroom",hasPhoto:!1,pins:[]},{id:"sp-living",name:"\u5BA2\u5385",icon:"\u{1F6CB}\uFE0F",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-tvstand",name:"\u7535\u89C6\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-living",hasPhoto:!1,pins:[]},{id:"sp-medbox",name:"\u836F\u7BB1",icon:"\u{1F48A}",parentId:"sp-living",hasPhoto:!1,pins:[]},{id:"sp-study",name:"\u4E66\u623F",icon:"\u{1F4DA}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-showcase",name:"\u5C55\u793A\u67DC",icon:"\u{1F5C4}\uFE0F",parentId:"sp-study",hasPhoto:!1,pins:[]},{id:"sp-entry",name:"\u7384\u5173",icon:"\u{1F6AA}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-entry-d1",name:"\u7B2C\u4E00\u5C42\u62BD\u5C49",icon:"\u{1F4E6}",parentId:"sp-entry",hasPhoto:!1,pins:[]},{id:"sp-closet",name:"\u8863\u5E3D\u95F4",icon:"\u{1F457}",parentId:null,hasPhoto:!1,pins:[]},{id:"sp-closet-top",name:"\u9876\u5C42",icon:"\u{1F4E6}",parentId:"sp-closet",hasPhoto:!1,pins:[]}]}function wn(i,e){if(!e||!Array.isArray(i))return"";let t=new Map(i.map(o=>[o.id,o])),n=[],s=t.get(e),r=new Set;for(;s&&!r.has(s.id);)r.add(s.id),n.unshift(s.name),s=s.parentId?t.get(s.parentId):null;return n.join(" \xB7 ")}function Ko(i,e){let t=new Set([e]),n=!0;for(;n;){n=!1;for(let s of i||[])s.parentId&&t.has(s.parentId)&&!t.has(s.id)&&(t.add(s.id),n=!0)}return t}function Li(i,e,t){if(!t)return!0;let n=Ko(e,t);if(i.spaceId&&n.has(i.spaceId))return!0;let s=wn(e,t);if(!s)return!1;let r=String(i.loc||"").replace(/\s*·\s*/g," \xB7 ").trim();return r===s||r.startsWith(s+" \xB7 ")}var Mm=["M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z","M5 10a7 7 0 0 1 14 0q0 6 2 7H3q2-1 2-7M10 21h4","M9 5H5v16h14V5h-4M9 3h6v4H9zM8 13l3 3 5-5","M12 4v16M4 12h16","M18 18l4 4M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0","M12 21S2 15 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8q0 6-10 13Z","M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0","M5 5l14 14M19 5 5 19","M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7.4-2.1a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V19a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H5a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V5a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H19a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.5 1Z","M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z","M3 7.5 12 3l9 4.5-9 4.5-9-4.5Zm0 4.5 9 4.5 9-4.5M3 16.5 12 21l9-4.5"];function Ut(i){return`<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${Mm[i]}"/></svg>`}function ee(i){return String(i??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function mt(i=0){let e=new Date;return e.setDate(e.getDate()+i),new Date(+e-e.getTimezoneOffset()*6e4).toISOString().slice(0,10)}function Pt(i,e=mt()){return i?Math.round((Date.parse(i)-Date.parse(e))/864e5):1/0}function Ht(i,e=mt()){let t=Pt(i,e);return Number.isFinite(t)?t<0?`\u5DF2\u8FC7\u671F ${Math.abs(t)} \u5929`:t===0?"\u4ECA\u5929\u5230\u671F":`${t} \u5929\u540E\u5230\u671F`:""}function Zh(i=new Date().getHours()){return i<6?"\u591C\u6DF1\u4E86":i<11?"\u65E9\u4E0A\u597D":i<14?"\u4E2D\u5348\u597D":i<18?"\u4E0B\u5348\u597D":"\u665A\u4E0A\u597D"}function Zo(i,e="model"){return String(i??"").replace(/[<>:"/\\|?*\x00-\x1f]/g,"_").replace(/\s+/g," ").trim().replace(/\.+$/,"").slice(0,80)||e}function ll(i){return!i||i<1024?`${i||0} B`:i<1024*1024?`${(i/1024).toFixed(1)} KB`:`${(i/(1024*1024)).toFixed(2)} MB`}function Jo(){let i=[["\u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC","sp-nightstand"],["\u5367\u5BA4 \xB7 \u68B3\u5986\u53F0","sp-vanity"],["\u4E66\u623F \xB7 \u5C55\u793A\u67DC","sp-showcase"],["\u5BA2\u5385 \xB7 \u7535\u89C6\u67DC","sp-tvstand"],["\u5367\u5BA4 \xB7 \u5E8A\u5934\u67DC","sp-nightstand"],["\u7384\u5173 \xB7 \u7B2C\u4E00\u5C42\u62BD\u5C49","sp-entry-d1"],["\u8863\u5E3D\u95F4 \xB7 \u9876\u5C42","sp-closet-top"],["\u5BA2\u5385 \xB7 \u836F\u7BB1","sp-medbox"]];return{version:3,rev:1,next:9,categories:[...Sn],dueThreshold:30,spaces:Fs(),notes:[],items:al.map((e,t)=>({id:t+1,k:t,name:e,cat:Sn[cl[t]],loc:i[t][0],spaceId:i[t][1],status:"normal",lentTo:"",returnBy:"",locHistory:[],fav:t===0||t===2,end:t===1?mt(12):t===7?mt(5):"",buy:"",opened:!1,openedAt:"",paoMonths:t===1?12:0,remindDays:0,qty:1,price:"",memo:"",finish:"prism",hasPhoto:!1,hasCut:!1,hasExtra:!1,useCut:!1,photoRev:0,demo:!0}))}}function ts(i){if(!i||typeof i!="string")return null;let e=i.match(/^data:([^;]+);base64,(.+)$/);if(!e)return null;let t=atob(e[2]),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new Blob([n],{type:e[1]})}function Hr(i){return new Promise((e,t)=>{let n=new FileReader;n.onload=()=>e(String(n.result)),n.onerror=()=>t(n.error),n.readAsDataURL(i)})}async function es(i,e="image/webp",t=.9){return new Promise((n,s)=>{i.toBlob(r=>{r?n(r):s(Error("Canvas export failed"))},e,t)})}async function Os(i,e=420,t=.85){let n;try{if(i instanceof Blob)n=await createImageBitmap(i);else if(i instanceof HTMLCanvasElement||i instanceof HTMLImageElement){let o=i.naturalWidth||i.width,a=i.naturalHeight||i.height,l=Math.min(1,e/Math.max(o,a,1)),c=document.createElement("canvas");return c.width=Math.max(1,Math.round(o*l)),c.height=Math.max(1,Math.round(a*l)),c.getContext("2d").drawImage(i,0,0,c.width,c.height),await es(c,"image/webp",t)}else return null;let s=Math.min(1,e/Math.max(n.width,n.height,1)),r=document.createElement("canvas");return r.width=Math.max(1,Math.round(n.width*s)),r.height=Math.max(1,Math.round(n.height*s)),r.getContext("2d").drawImage(n,0,0,r.width,r.height),await es(r,"image/webp",t)}finally{n?.close()}}var jo=[{key:"aurora",label:"\u6781\u5149\u7D2B",grad:"linear-gradient(135deg, #6849da 0%, #8f7bff 50%, #64c2ff 100%)"},{key:"sunset",label:"\u6696\u65E5\u73AB\u7470",grad:"linear-gradient(135deg, #e86f8c 0%, #f59f7f 55%, #ffd39b 100%)"},{key:"glacier",label:"\u6DF1\u6D77\u51B0\u6676",grad:"linear-gradient(135deg, #275d8c 0%, #4d9cd6 55%, #8ce2ec 100%)"},{key:"obsidian",label:"\u9ED1\u91D1\u5178\u85CF",grad:"linear-gradient(135deg, #161621 0%, #2f2a36 55%, #8c6628 100%)"}];function Jh(i){return jo.find(e=>e.key===i)||jo[0]}function Qo(i,e={}){let t=i.items||[],n=i.spaces||[],s=i.notes||[],r=t.filter(f=>!f.demo),o=t.some(f=>f.hasPhoto),a=n.some(f=>f.hasPhoto&&(f.pins||[]).length>0),l=t.some(f=>f.opened&&f.paoMonths>0),c=t.some(f=>bt(f).date)&&s.length>0,u=(e.meshCount||0)>0,h=[{id:"first-card",icon:"\u2726",title:"\u521D\u5165\u85CF\u9986",desc:"\u62E5\u6709\u81F3\u5C11 1 \u4EF6\u6536\u85CF\u7269\u54C1",unlocked:t.length>=1,progress:`${Math.min(t.length,1)}/1`},{id:"collector-10",icon:"\u{1F48E}",title:"\u95EA\u5361\u85CF\u5BB6",desc:"\u6536\u85CF\u7269\u54C1\u8FBE\u5230 10 \u4EF6",unlocked:t.length>=10,progress:`${Math.min(t.length,10)}/10`},{id:"photo-maker",icon:"\u{1F4F8}",title:"\u5B9E\u62CD\u5236\u5361\u5E08",desc:"\u4F7F\u7528\u771F\u5B9E\u7167\u7247\u5236\u4F5C\u6536\u85CF\u5361",unlocked:o,progress:o?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"space-architect",icon:"\u{1F3E0}",title:"\u7A7A\u95F4\u89C4\u5212\u5E08",desc:"\u5EFA\u7ACB 5 \u4E2A\u4EE5\u4E0A\u7A7A\u95F4\u5E76\u4E0A\u4F20\u5B9E\u666F\u6807\u6CE8",unlocked:n.length>=5&&a,progress:a?"\u5DF2\u8FBE\u6210":`${n.length} \u7A7A\u95F4`},{id:"pao-keeper",icon:"\u{1F9F4}",title:"\u5F00\u5C01\u671F\u9650\u7BA1\u5BB6",desc:"\u4E3A\u7269\u54C1\u542F\u7528 PAO \u5F00\u5C01\u671F\u9650\u7BA1\u7406",unlocked:l,progress:l?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"time-master",icon:"\u23F0",title:"\u672A\u96E8\u7EF8\u7F2A",desc:"\u540C\u65F6\u7BA1\u7406\u5230\u671F\u7269\u54C1\u4E0E\u5907\u5FD8\u63D0\u9192",unlocked:c,progress:c?"\u5DF2\u8FBE\u6210":"\u672A\u8FBE\u6210"},{id:"mesh-creator",icon:"\u{1F9CA}",title:"3D \u9020\u7269\u5E08",desc:"\u901A\u8FC7\u672C\u673A TripoSR \u751F\u6210 3D \u6A21\u578B",unlocked:u,progress:u?`${e.meshCount} \u4E2A`:"\u672A\u8FBE\u6210"},{id:"real-collection",icon:"\u{1F31F}",title:"\u751F\u6D3B\u56FE\u9274",desc:"\u4EB2\u624B\u5F55\u5165 5 \u4EF6\u81EA\u5DF1\u7684\u771F\u5B9E\u7269\u54C1",unlocked:r.length>=5,progress:`${Math.min(r.length,5)}/5`}],d=h.filter(f=>f.unlocked).length;return{list:h,unlockedCount:d,totalCount:h.length}}var Di={mode:"local",endpoint:"https://api.openai.com/v1/chat/completions",model:"gpt-4o-mini",apiKey:""};function jh(i){return!i||typeof i!="object"?{...Di}:{mode:i.mode==="cloud"?"cloud":"local",endpoint:String(i.endpoint||Di.endpoint),model:String(i.model||Di.model),apiKey:""}}function Sm(i){let e=String(i||"").trim(),t=e.match(/```(?:json)?\s*([\s\S]*?)```/i),n=t?t[1].trim():e,s=n.indexOf("{"),r=n.lastIndexOf("}");if(s<0||r<=s)throw Error("\u4E91\u7AEF\u8FD4\u56DE\u672A\u5305\u542B JSON \u5BF9\u8C61");return JSON.parse(n.slice(s,r+1))}function wm(i){let t=i.naturalWidth||i.width||1,n=i.naturalHeight||i.height||1,s=Math.min(1,1024/Math.max(t,n)),r=document.createElement("canvas");return r.width=Math.max(1,Math.round(t*s)),r.height=Math.max(1,Math.round(n*s)),r.getContext("2d").drawImage(i,0,0,r.width,r.height),r.toDataURL("image/jpeg",.85)}function Tm(i,e=[]){if(!i||typeof i!="object")return{};let t={};if(typeof i.item=="string"&&i.item.trim()&&(t.item=i.item.trim().slice(0,60)),typeof i.cat=="string"&&e.includes(i.cat.trim())&&(t.cat=i.cat.trim()),typeof i.loc=="string"&&i.loc.trim()&&(t.loc=i.loc.trim().slice(0,100)),typeof i.buy=="string"){let s=Br(i.buy,{allowYearMonth:!1});s&&(t.buy=s)}if(typeof i.end=="string"){let s=Br(i.end,{allowYearMonth:!0});s&&(t.end=s)}let n=Number(i.paoMonths);return Number.isFinite(n)&&n>0&&n<=60&&(t.paoMonths=Math.round(n)),typeof i.memo=="string"&&i.memo.trim()&&(t.memo=i.memo.trim().slice(0,200)),t}async function Qh(i,e,t,n){if(!e||e.mode!=="cloud"||!e.endpoint||!e.apiKey)throw Error("\u4E91\u7AEF AI \u672A\u914D\u7F6E");let s=wm(i),r=["\u4F60\u662F\u4E2A\u4EBA\u7269\u54C1\u6536\u7EB3\u52A9\u624B\u3002\u8BF7\u8BC6\u522B\u56FE\u7247\u4E2D\u7684\u7269\u54C1\u548C\u5305\u88C5\u4FE1\u606F\uFF0C\u4EC5\u8FD4\u56DE JSON \u5BF9\u8C61\uFF0C\u4E0D\u8981\u5305\u542B\u989D\u5916\u89E3\u91CA\u3002","\u5B57\u6BB5\u8BF4\u660E\uFF1A",'- item: \u7269\u54C1\u540D\u79F0\uFF08\u5C3D\u91CF\u5305\u542B\u54C1\u724C\u548C\u5177\u4F53\u578B\u53F7/\u54C1\u540D\uFF0C\u5982 "Sony WH-1000XM5 \u8033\u673A" \u6216 "\u7406\u80A4\u6CC9 B5 \u4FEE\u62A4\u971C"\uFF09',`- cat: \u5FC5\u987B\u4ECE\u4EE5\u4E0B\u5206\u7C7B\u4E2D\u9009\u4E00\u4E2A\uFF1A${t.join("\u3001")}`,"- loc: \u82E5\u56FE\u4E2D\u53EF\u89C1\u5B58\u653E\u4F4D\u7F6E\u6216\u660E\u663E\u573A\u666F\uFF08\u5982\u4E66\u684C/\u8863\u67DC/\u51B0\u7BB1/\u836F\u7BB1\uFF09\u5219\u586B\u5199\uFF0C\u5426\u5219\u7559\u7A7A\u5B57\u7B26\u4E32","- buy: \u4EC5\u5728\u660E\u786E\u6807\u6709\u8D2D\u4E70\u65E5\u671F\u65F6\u586B\u5199 YYYY-MM-DD\uFF08\u4E0D\u8981\u628A\u751F\u4EA7\u65E5\u671F\u586B\u6210\u8D2D\u4E70\u65E5\u671F\uFF09\uFF0C\u5426\u5219\u7559\u7A7A","- end: \u5305\u88C5\u5230\u671F/\u6709\u6548\u671F\u81F3\uFF08YYYY-MM-DD \u6216 YYYY-MM\uFF09\uFF0C\u672A\u770B\u5230\u7559\u7A7A","- paoMonths: \u82E5\u5305\u88C5\u4E0A\u6709 6M/12M/24M \u5F00\u5C01\u56FE\u6807\u5219\u586B\u6570\u5B57\uFF0C\u5426\u5219 0","- memo: \u7B80\u77ED\u89C4\u683C\u6216\u8865\u5145\u8BF4\u660E\uFF08\u5982\u5BB9\u91CF/\u8272\u53F7\uFF09\uFF0C\u672A\u770B\u5230\u7559\u7A7A"].join(`
`),o=n?AbortSignal.any([n,AbortSignal.timeout(25e3)]):AbortSignal.timeout(25e3),a=await fetch(e.endpoint,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.apiKey}`},body:JSON.stringify({model:e.model||Di.model,temperature:.1,messages:[{role:"user",content:[{type:"text",text:r},{type:"image_url",image_url:{url:s}}]}]}),signal:o});if(!a.ok)throw Error(`\u4E91\u7AEF\u8BC6\u522B\u63A5\u53E3\u8FD4\u56DE HTTP ${a.status}`);let c=(await a.json())?.choices?.[0]?.message?.content||"",u=Sm(c);return Tm(u,t)}var Em=[["\u7F8E\u5986",/化妆品|护肤品?|彩妆|美妆|面霜|精华|口红|防晒|香水/],["\u836F\u54C1",/药品?|吃药|保健品|维生素|药箱/],["\u6570\u7801",/数码|电子产品?|电器|充电|耳机|相机|手机|电脑/],["\u65E5\u7528",/日用品?|生活用品?|日用|厨具|清洁/]],Am=/我的|家里|屋里|有没有|还有没有|还有|放在哪里|在哪里|在哪儿|在哪|放哪了?|放哪儿了?|在什么地方|什么位置|什么东西|哪些东西|哪些|有没有买|还回来了吗|还了吗|归还了吗|借给朋友的|借给别人的|借出去的?|上次|请问|帮我查一下|帮我找一下|查一下|找一下|看看|一下|一共|总共|多少|多少钱|总价|花了|过期了?|要过期|快过期|即将过期|已过期|下个月|下月|这个月|本月|本周|这周|今天|明天|未完成|待办|备忘|提醒|闲置的?|已用完的?|用完的?|已归档的?|归档的?|找不到的?|丢失的?|遗失的?|里有什么|里面有什么|有什么|的|了|吗|呢|啊|[？?！!，,。.\s]/g,nd=["\u54EA\u4E9B\u5316\u5986\u54C1\u4E0B\u4E2A\u6708\u8981\u8FC7\u671F\uFF1F","\u501F\u51FA\u53BB\u7684\u4E1C\u897F\u6709\u54EA\u4E9B\uFF1F","\u5367\u5BA4\u91CC\u6709\u4EC0\u4E48\uFF1F","\u5BB6\u91CC\u4E00\u5171\u6709\u591A\u5C11\u4E1C\u897F\uFF1F","\u4ECA\u5929\u6709\u4EC0\u4E48\u5F85\u529E\uFF1F"];function Cm(i,e=[]){for(let t of e)if(t&&i.includes(t))return t;for(let[t,n]of Em)if(n.test(i))return t;return""}function ed(i,e=[],t=""){let n=String(i||"").toLowerCase();for(let s of e)s&&(n=n.replaceAll(s.toLowerCase()," "));return t&&(n=n.replaceAll(t.toLowerCase()," ")),n=n.replace(Am," ").trim(),n.split(/\s+/).map(s=>s.trim()).filter(s=>s.length>=1)}function td(i,e=0){let[t,n]=i.split("-").map(Number),s=t*12+(n-1)+e,r=Math.floor(s/12),o=s%12,a=`${r}-${String(o+1).padStart(2,"0")}-01`,l=new Date(Date.UTC(r,o+1,0)).getUTCDate(),c=`${r}-${String(o+1).padStart(2,"0")}-${String(l).padStart(2,"0")}`;return{start:a,end:c,label:`${r}\u5E74${o+1}\u6708`}}function ul(i,e,t=[]){if(!e.length)return 0;let n=t.filter(o=>o.link===i.id).map(o=>o.text).join(" "),s=[i.name,i.loc,i.cat,i.memo||"",i.lentTo||"",n].join(" ").toLowerCase(),r=0;for(let o of e)if(i.name.toLowerCase().includes(o))r+=4;else if(s.includes(o))r+=2;else{let a=0;for(let l of o)l.trim()&&s.includes(l)&&a++;o.length>=2&&a>=Math.ceil(o.length*.6)&&(r+=1)}return r}function id(i){let e=String(i||"").trim();return e?/[？?]|在哪|放哪|有没有|还有|过期|借出|借给|还回来|找不到|闲置|用完|归档|有什么|多少|多少钱|待办|备忘/.test(e):!1}function sd(i,e,t=mt()){let n=String(i||"").trim();if(!n)return null;let s=e.items||[],r=e.notes||[],o=e.spaces||[],a=e.dueThreshold||30;if(/待办|备忘|提醒事项|记得做/.test(n)&&!/过期/.test(n)){let m=!/全部|已完成/.test(n),p=r.filter(b=>m?!b.done:!0);return{intent:"notes",answer:p.length?`\u5171\u6709 ${p.length} \u6761${m?"\u672A\u5B8C\u6210\u5F85\u529E":"\u5907\u5FD8"}\uFF1A${p.slice(0,3).map(b=>`\u300C${b.text}\u300D`).join("\u3001")}${p.length>3?" \u7B49":""}`:"\u76EE\u524D\u6CA1\u6709\u672A\u5B8C\u6210\u7684\u5F85\u529E\u5907\u5FD8\u3002",items:[],notes:p}}if(/(一共|总共).*(多少|几件)|花了多少钱|总价值|总金额/.test(n)){let m=s.reduce((b,_)=>b+(Number(_.qty)||1),0),p=s.reduce((b,_)=>{let T=Number(_.price);return Number.isFinite(T)&&T>0?b+T*(Number(_.qty)||1):b},0);return{intent:"summary",answer:`\u5F53\u524D\u5171\u6536\u5F55 ${s.length} \u79CD\u7269\u54C1\uFF08\u5408\u8BA1 ${m} \u4EF6\uFF09\uFF0C\u5206\u5E03\u4E8E ${o.length} \u4E2A\u7A7A\u95F4${p>0?`\uFF0C\u5DF2\u8BB0\u5F55\u603B\u4F30\u503C \xA5${p.toFixed(2)}`:""}\u3002`,items:s.slice(0,4),notes:[]}}let l=Cm(n,e.categories||[]);if(/过期|临期|到期|保质期/.test(n)){let m=`${a} \u5929\u5185\u5373\u5C06\u8FC7\u671F\u6216\u5DF2\u8FC7\u671F`,p=(T,v)=>v<=T.threshold;if(/已过期/.test(n))m="\u5DF2\u8FC7\u671F",p=(T,v)=>v<0;else if(/下个月|下月/.test(n)){let T=td(t,1);m=`${T.label}\uFF08\u4E0B\u4E2A\u6708\uFF09\u5230\u671F`,p=v=>v.date>=T.start&&v.date<=T.end}else if(/这个月|本月/.test(n)){let T=td(t,0);m=`${T.label}\uFF08\u672C\u6708\uFF09\u5230\u671F`,p=v=>v.date>=T.start&&v.date<=T.end}else/本周|这周|7天|七天/.test(n)&&(m="7 \u5929\u5185\u5230\u671F",p=(T,v)=>v>=0&&v<=7);let M=s.filter(T=>{let v=T.status||"normal";if(v==="used"||v==="archived"||l&&T.cat!==l)return!1;let C=bt(T,a);return C.date?p(C,Pt(C.date,t)):!1}).sort((T,v)=>Pt(bt(T,a).date,t)-Pt(bt(v,a).date,t)),b=l?`\u300C${l}\u300D\u5206\u7C7B\u4E2D`:"";return{intent:"expiry",answer:M.length?`${b}\u5171\u6709 ${M.length} \u4EF6\u7269\u54C1${m}\uFF1A${M.slice(0,4).map(T=>{let v=bt(T,a);return`${T.name}\uFF08${v.date}\uFF0C${Ht(v.date,t)}\uFF09`}).join("\uFF1B")}`:`${b}\u6682\u672A\u53D1\u73B0${m}\u7684\u7269\u54C1\u3002`,items:M,notes:[]}}let c=/借出|借给|还回来|归还/.test(n)?"lent":/找不到|丢了|遗失/.test(n)?"lost":/闲置/.test(n)?"idle":/已用完|用完了/.test(n)?"used":/已归档|归档/.test(n)?"archived":"";if(c){let m=ed(n,[],l),p=s.filter(_=>(_.status||"normal")===c);if(m.length){let _=p.filter(T=>ul(T,m,r)>0);_.length&&(p=_)}let M=Pi(c);if(c==="lent"){if(p.length)return{intent:"status",answer:`\u5F53\u524D\u6709 ${p.length} \u4EF6\u501F\u51FA\u672A\u8FD8\uFF1A${p.slice(0,4).map(v=>`${v.name}\uFF08${v.lentTo?`\u501F\u7ED9 ${v.lentTo}`:"\u5DF2\u501F\u51FA"}${v.returnBy?`\uFF0C\u9884\u8BA1 ${v.returnBy} \u5F52\u8FD8`:""}\uFF09`).join("\uFF1B")}\u3002`,items:p,notes:[]};let _=m.length?s.filter(T=>ul(T,m,r)>0):[];if(_.length){let T=_[0];return{intent:"status",answer:`\u300C${T.name}\u300D\u76EE\u524D\u72B6\u6001\u4E3A\u300C${Pi(T.status||"normal").label}\u300D\uFF0C\u5B58\u653E\u5728\u300C${T.loc}\u300D\uFF08\u672A\u6807\u8BB0\u4E3A\u501F\u51FA\uFF09\u3002`,items:_,notes:[]}}return{intent:"status",answer:"\u76EE\u524D\u6CA1\u6709\u6807\u8BB0\u4E3A\u300C\u501F\u51FA\u300D\u7684\u7269\u54C1\u3002",items:[],notes:[]}}return{intent:"status",answer:p.length?`\u72B6\u6001\u4E3A\u300C${M.badge} ${M.label}\u300D\u7684\u7269\u54C1\u5171 ${p.length} \u4EF6\uFF1A${p.slice(0,4).map(_=>_.name).join("\u3001")}`:`\u76EE\u524D\u6CA1\u6709\u72B6\u6001\u4E3A\u300C${M.label}\u300D\u7684\u7269\u54C1\u3002`,items:p,notes:[]}}let u=o.filter(m=>m.name&&n.includes(m.name));if(u.length&&/有什么|放了什么|里面|物品/.test(n)){u.sort((_,T)=>wn(o,T.id).length-wn(o,_.id).length);let m=u[0],p=wn(o,m.id),M=s.filter(_=>Li(_,o,m.id));return{intent:"space",answer:M.length?`\u300C${p}\u300D\u5171\u6709 ${M.length} \u4EF6\u7269\u54C1\uFF1A${M.slice(0,5).map(_=>_.name).join("\u3001")}${M.length>5?" \u7B49":""}\u3002`:`\u300C${p}\u300D\u76EE\u524D\u8FD8\u6CA1\u6709\u6536\u5F55\u7269\u54C1\u3002`,items:M,notes:[]}}let h=ed(n,u.map(m=>m.name),l),f=s.map(m=>({item:m,score:ul(m,h,r)+(l&&m.cat===l?2:0)+(u.some(p=>Li(m,o,p.id))?2:0)})).filter(m=>m.score>0).sort((m,p)=>p.score-m.score).map(m=>m.item);if(!f.length)return{intent:"lookup",answer:`\u5728\u4F60\u7684\u6536\u85CF\u4E2D\u6CA1\u6709\u627E\u5230\u4E0E\u300C${h.join(" ")||n}\u300D\u5339\u914D\u7684\u7269\u54C1\u3002`,items:[],notes:[]};if(/有没有|还有没有|还有/.test(n)){let m=f.filter(M=>M.status!=="used"&&M.status!=="lost");return{intent:"stock",answer:m.length?`\u6709\uFF01\u627E\u5230 ${m.length} \u4EF6\u53EF\u7528\u7269\u54C1\uFF1A${m.slice(0,3).map(M=>`${M.name}\uFF08\u6570\u91CF ${M.qty||1}\uFF0C\u4F4D\u4E8E\u300C${M.loc}\u300D\uFF09`).join("\uFF1B")}\u3002`:`\u627E\u5230 ${f.length} \u6761\u76F8\u5173\u8BB0\u5F55\uFF0C\u4F46\u72B6\u6001\u5747\u4E3A\u300C\u5DF2\u7528\u5B8C\u300D\u6216\u300C\u627E\u4E0D\u5230\u300D\u3002`,items:f,notes:[]}}let g=f[0];return{intent:"lookup",answer:f.length===1?`\u300C${g.name}\u300D\u5B58\u653E\u5728\u300C${g.loc}\u300D\uFF08\u72B6\u6001\uFF1A${Pi(g.status||"normal").label}\uFF09\u3002`:`\u627E\u5230 ${f.length} \u4EF6\u76F8\u5173\u7269\u54C1\uFF1A${f.slice(0,3).map(m=>`${m.name} \u2192 ${m.loc}`).join("\uFF1B")}${f.length>3?" \u7B49":""}\u3002`,items:f,notes:[]}}function rd(){return typeof window<"u"&&!!(window.SpeechRecognition||window.webkitSpeechRecognition)}function od({onInterim:i,onResult:e,onError:t,onEnd:n}={}){let s=window.SpeechRecognition||window.webkitSpeechRecognition;if(!s)return t?.("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u8BED\u97F3\u8F93\u5165"),null;let r=new s;r.lang="zh-CN",r.interimResults=!0,r.maxAlternatives=1;let o="";r.onresult=a=>{let l="";for(let u=a.resultIndex;u<a.results.length;u++){let h=a.results[u][0]?.transcript||"";a.results[u].isFinal?o+=h:l+=h}let c=(o+l).trim();c&&i?.(c),o.trim()&&e?.(o.trim())},r.onerror=a=>{let l=a?.error||"unknown",c={"not-allowed":"\u672A\u83B7\u5F97\u9EA6\u514B\u98CE\u6743\u9650","no-speech":"\u6CA1\u6709\u68C0\u6D4B\u5230\u8BED\u97F3\u8F93\u5165",network:"\u8BED\u97F3\u8BC6\u522B\u9700\u8981\u7F51\u7EDC\u8FDE\u63A5",aborted:""},u=l in c?c[l]:`\u8BED\u97F3\u8BC6\u522B\u5931\u8D25 (${l})`;u&&t?.(u)},r.onend=()=>{n?.(o.trim())};try{r.start()}catch(a){return t?.(a?.message||"\u65E0\u6CD5\u542F\u52A8\u8BED\u97F3\u8BC6\u522B"),null}return()=>{try{r.stop()}catch{}}}var Rm="mythings-v1",ft="data",ks="rollback:last",Im="mythings-sync-v1",ea=null,Bs=null,ad=`${Date.now()}-${Math.random().toString(36).slice(2,8)}`,Tn=new Map,hl=new Set,Pm=new Set(Qi.map(i=>i.key)),Lm=new Set(Ps.map(i=>i.key));function Vt(i){return new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error)})}function Vr(i){return new Promise((e,t)=>{i.oncomplete=()=>e(),i.onabort=()=>t(i.error||Error("Transaction aborted")),i.onerror=()=>t(i.error||Error("Transaction failed"))})}function cd(){if(Bs||typeof BroadcastChannel>"u")return Bs;try{Bs=new BroadcastChannel(Im),Bs.onmessage=({data:i})=>{if(!(!i||i.sender===ad))for(let e of hl)e(i)}}catch{Bs=null}return Bs}function Gr(i){let e=cd();try{e?.postMessage({sender:ad,rev:i,at:Date.now()})}catch{}}function ld(i){return cd(),hl.add(i),()=>hl.delete(i)}async function sn(){if(ea)return ea;let i=indexedDB.open(Rm,1);return i.onupgradeneeded=()=>{i.result.objectStoreNames.contains(ft)||i.result.createObjectStore(ft)},ea=await Vt(i),ea}function Ie(i,e){return`${i}:${e}`}function ns(i,e){return Tn.get(Ie(i,e))||""}function hn(i,e,t){let n=Ie(i,e),s=Tn.get(n);if(s&&URL.revokeObjectURL(s),t instanceof Blob){let r=URL.createObjectURL(t);return Tn.set(n,r),r}return Tn.delete(n),""}function Dm(i){for(let e of["photo","cut","thumb","extra"]){let t=Ie(e,i),n=Tn.get(t);n&&(URL.revokeObjectURL(n),Tn.delete(t))}}function Nm(i){let e=Ie("space-photo",i),t=Tn.get(e);t&&(URL.revokeObjectURL(t),Tn.delete(e))}function Um(){for(let i of Tn.values())URL.revokeObjectURL(i);Tn.clear()}async function Ft(i){let t=(await sn()).transaction(ft,"readonly");return Vt(t.objectStore(ft).get(i))}async function Fm(i,e){let n=(await sn()).transaction(ft,"readwrite");n.objectStore(ft).put(e,i),await Vr(n)}async function zs(i,e=[]){let s=(await sn()).transaction(ft,"readonly").objectStore(ft),r=[];for(let o of i)if(!(!o.hasPhoto&&!o.hasCut))for(let a of["thumb","cut","photo"]){if(a==="cut"&&!o.hasCut)continue;let l=Ie(a,o.id);Tn.has(l)||r.push(Vt(s.get(l)).then(c=>{c instanceof Blob&&hn(a,o.id,c)}).catch(()=>{}))}for(let o of e){if(!o.hasPhoto)continue;let a=Ie("space-photo",o.id);Tn.has(a)||r.push(Vt(s.get(a)).then(l=>{l instanceof Blob&&hn("space-photo",o.id,l)}).catch(()=>{}))}await Promise.all(r)}async function Ni(i,e){let t=ns(i,e);if(t)return t;let n=await Ft(Ie(i,e));return n instanceof Blob?hn(i,e,n):""}function Kn(i){let e=Array.isArray(i.categories)&&i.categories.length?[...new Set(i.categories.map(u=>String(u).trim()).filter(Boolean))]:[...Sn],t=Number.isFinite(Number(i.dueThreshold))&&Number(i.dueThreshold)>0?Math.min(365,Math.max(1,Math.round(Number(i.dueThreshold)))):30,n=Array.isArray(i.spaces)&&i.spaces.length?i.spaces.map(u=>({id:String(u.id),name:String(u.name||"\u672A\u547D\u540D\u7A7A\u95F4"),icon:String(u.icon||"\u{1F4E6}"),parentId:u.parentId?String(u.parentId):null,hasPhoto:!!u.hasPhoto,pins:Array.isArray(u.pins)?u.pins.map(h=>({id:String(h.id),x:Math.max(0,Math.min(1,Number(h.x)||.5)),y:Math.max(0,Math.min(1,Number(h.y)||.5)),label:String(h.label||""),childSpaceId:h.childSpaceId?String(h.childSpaceId):"",itemId:Number(h.itemId)||0})):[]})):Fs(),s=Array.isArray(i.items)?i.items.map(u=>({...u,finish:u.finish||"prism",status:Pm.has(u.status)?u.status:"normal",lentTo:String(u.lentTo||""),returnBy:String(u.returnBy||""),spaceId:u.spaceId?String(u.spaceId):"",locHistory:Array.isArray(u.locHistory)?u.locHistory.slice(-30):[],qty:Number.isFinite(Number(u.qty))&&Number(u.qty)>0?Number(u.qty):1,price:u.price??"",memo:u.memo??"",buy:u.buy||"",end:u.end||"",opened:!!u.opened,openedAt:String(u.openedAt||""),paoMonths:Math.max(0,Math.min(120,Math.round(Number(u.paoMonths)||0))),remindDays:Math.max(0,Math.min(365,Math.round(Number(u.remindDays)||0))),hasPhoto:!!(u.hasPhoto||u.photo),hasCut:!!(u.hasCut||u.cut),hasExtra:!!u.hasExtra,useCut:!!(u.useCut&&(u.hasCut||u.cut)),photoRev:Number(u.photoRev)||0})):[],r=Array.isArray(i.notes)?i.notes.map(u=>({...u,repeat:Lm.has(u.repeat)?u.repeat:"none"})):[],o=i.theme==="dark"||i.theme==="light"?i.theme:"auto",a={title:String(i.album?.title||"\u6211\u7684\u6536\u85CF"),subtitle:String(i.album?.subtitle||"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361"),cover:String(i.album?.cover||"aurora")},l={mode:i.aiConfig?.mode==="cloud"?"cloud":"local",endpoint:String(i.aiConfig?.endpoint||"https://api.openai.com/v1/chat/completions"),model:String(i.aiConfig?.model||"gpt-4o-mini"),apiKey:String(i.aiConfig?.apiKey||"")},c=s.reduce((u,h)=>Math.max(u,Number(h.id)||0),0);return{version:3,rev:Math.max(1,Number(i.rev)||1),next:Math.max(Number(i.next)||1,c+1),categories:e,dueThreshold:t,notificationsEnabled:!!i.notificationsEnabled,theme:o,album:a,aiConfig:l,spaces:n,items:s,notes:r}}async function ud(){let i=await sn(),e=await Ft(1);if(!e){let o=Jo();return await Fm(1,o),o}let t=e.version!==3,n=[],s=[];for(let o of e.items||[]){let a={...o};if(typeof a.photo=="string"&&a.photo.startsWith("data:")){t=!0;let l=ts(a.photo);if(l){n.push([Ie("photo",a.id),l]);let c=await Os(l).catch(()=>null);c&&n.push([Ie("thumb",a.id),c]),a.hasPhoto=!0}delete a.photo}else"photo"in a&&(t=!0,delete a.photo);if(typeof a.cut=="string"&&a.cut.startsWith("data:")){t=!0;let l=ts(a.cut);l&&(n.push([Ie("cut",a.id),l]),a.hasCut=!0),delete a.cut}else"cut"in a&&(t=!0,delete a.cut);s.push(a)}let r=Kn({...e,items:s});if(t){let o=i.transaction(ft,"readwrite"),a=o.objectStore(ft);for(let[l,c]of n)a.put(c,l);a.put(r,1),await Vr(o);for(let[l,c]of n){let[u,h]=l.split(":");hn(u,Number(h),c)}}return await zs(r.items,r.spaces),r}async function dl(i){let e=await Ft(1);if(!e)return null;let t=Kn(e);return t.rev<=i?null:(await zs(t.items,t.spaces),t)}async function hd(i,e={}){let{mediaChanges:t=null,spaceMediaChange:n=null}=e,s=await sn(),r=await new Promise((o,a)=>{let l=s.transaction(ft,"readwrite"),c=l.objectStore(ft),u=null,h=[],d=[];l.oncomplete=()=>o({state:u,removedItemIds:h,removedSpaceIds:d}),l.onabort=()=>a(l.error||Error("Transaction aborted")),l.onerror=()=>a(l.error||Error("Transaction failed"));let f=c.get(1);f.onsuccess=()=>{try{let g=f.result?Kn(f.result):Jo(),x=i(g),m=Kn({...x,rev:(g.rev||0)+1});for(let p of g.items){let M=m.items.find(b=>b.id===p.id);M?(p.photoRev!==M.photoRev||p.hasPhoto!==M.hasPhoto||p.hasCut!==M.hasCut)&&c.delete(Ie("mesh",p.id)):(h.push(p.id),c.delete(Ie("photo",p.id)),c.delete(Ie("cut",p.id)),c.delete(Ie("thumb",p.id)),c.delete(Ie("extra",p.id)),c.delete(Ie("mesh",p.id)))}for(let p of g.spaces)m.spaces.some(M=>M.id===p.id)||(d.push(p.id),c.delete(Ie("space-photo",p.id)));if(t&&t.id!=null){let{id:p,photo:M,cut:b,thumb:_,extra:T}=t;M===null?c.delete(Ie("photo",p)):M instanceof Blob&&c.put(M,Ie("photo",p)),b===null?c.delete(Ie("cut",p)):b instanceof Blob&&c.put(b,Ie("cut",p)),_===null?c.delete(Ie("thumb",p)):_ instanceof Blob&&c.put(_,Ie("thumb",p)),T===null?c.delete(Ie("extra",p)):T instanceof Blob&&c.put(T,Ie("extra",p))}if(n&&n.spaceId){let{spaceId:p,photo:M}=n;M===null?c.delete(Ie("space-photo",p)):M instanceof Blob&&c.put(M,Ie("space-photo",p))}c.put(m,1),u=m}catch(g){l.abort(),a(g)}}});for(let o of r.removedItemIds)Dm(o);for(let o of r.removedSpaceIds)Nm(o);if(t&&t.id!=null){let{id:o,photo:a,cut:l,thumb:c,extra:u}=t;a!==void 0&&hn("photo",o,a),l!==void 0&&hn("cut",o,l),c!==void 0&&hn("thumb",o,c),u!==void 0&&hn("extra",o,u)}if(n&&n.spaceId){let{spaceId:o,photo:a}=n;a!==void 0&&hn("space-photo",o,a)}return await zs(r.state.items,r.state.spaces),Gr(r.state.rev),r.state}async function dd(i){let n=(await sn()).transaction(ft,"readonly").objectStore(ft),[s,r,o,a,l]=await Promise.all([Vt(n.get(Ie("photo",i))),Vt(n.get(Ie("cut",i))),Vt(n.get(Ie("thumb",i))),Vt(n.get(Ie("extra",i))),Vt(n.get(Ie("mesh",i)))]);return{photo:s,cut:r,thumb:o,extra:a,mesh:l}}async function fd(i,e,t){let n=await sn(),s=await new Promise((r,o)=>{let a=n.transaction(ft,"readwrite"),l=a.objectStore(ft),c=null;a.oncomplete=()=>r(c),a.onabort=()=>o(a.error||Error("Restore aborted")),a.onerror=()=>o(a.error||Error("Restore failed"));let u=l.get(1);u.onsuccess=()=>{let h=u.result?Kn(u.result):Jo(),d=new Set(h.items.map(x=>x.id)),f=i.filter(x=>!d.has(x.id)),g=h.notes.map(x=>e.has(x.id)&&x.link===0?{...x,link:e.get(x.id)}:x);c=Kn({...h,rev:(h.rev||0)+1,items:[...f,...h.items],notes:g});for(let[x,m]of t)m.photo instanceof Blob&&l.put(m.photo,Ie("photo",x)),m.cut instanceof Blob&&l.put(m.cut,Ie("cut",x)),m.thumb instanceof Blob&&l.put(m.thumb,Ie("thumb",x)),m.extra instanceof Blob&&l.put(m.extra,Ie("extra",x)),m.mesh instanceof ArrayBuffer&&l.put(m.mesh,Ie("mesh",x));l.put(c,1)}});for(let[r,o]of t)o.photo instanceof Blob&&hn("photo",r,o.photo),o.cut instanceof Blob&&hn("cut",r,o.cut),o.thumb instanceof Blob&&hn("thumb",r,o.thumb),o.extra instanceof Blob&&hn("extra",r,o.extra);return Gr(s.rev),s}async function pd(i){return Ft(Ie("mesh",i))}async function md(i,e){let n=(await sn()).transaction(ft,"readwrite"),s=n.objectStore(ft),o=(await Vt(s.get(1)))?.items?.find(a=>a.id===i.id);if(!o||o.photoRev!==i.photoRev||!o.hasPhoto)throw n.abort(),Error("\u7167\u7247\u5DF2\u66F4\u6362\u6216\u7269\u54C1\u5DF2\u5220\u9664");s.put(e,Ie("mesh",i.id)),await Vr(n)}async function gd(){let t=(await sn()).transaction(ft,"readonly").objectStore(ft),n=await Vt(t.getAllKeys()),s=0,r=0,o=0,a=0;for(let l of n){if(typeof l!="string"||l===ks)continue;let c=await Vt(t.get(l));l.startsWith("mesh:")&&c instanceof ArrayBuffer?(a++,o+=c.byteLength):c instanceof Blob&&(r++,s+=c.size)}return{photoCount:r,photoBytes:s,meshCount:a,meshBytes:o}}async function xd(){let e=(await sn()).transaction(ft,"readwrite"),t=e.objectStore(ft),n=await Vt(t.getAllKeys()),s=0;for(let r of n)typeof r=="string"&&r.startsWith("mesh:")&&(t.delete(r),s++);return await Vr(e),s}async function Om(){let t=(await sn()).transaction(ft,"readonly").objectStore(ft),n=await Vt(t.getAllKeys()),s=[],r=null;for(let o of n){if(o===ks)continue;let a=await Vt(t.get(o));o===1?r=a:typeof o=="string"&&s.push([o,a])}return{savedAt:new Date().toISOString(),state:r,media:s}}async function _d(){let i=await Ft(ks);return!i||!i.state?null:{savedAt:i.savedAt,itemCount:i.state.items?.length||0,noteCount:i.state.notes?.length||0}}async function fl(i,e,{saveRollback:t=!0}={}){let n=t?await Om():null,s=await sn(),r=await Ft(1),o=Math.max(Number(r?.rev)||1,Number(i.rev)||1)+1,a=Kn({...i,rev:o}),l=s.transaction(ft,"readwrite"),c=l.objectStore(ft),u=await Vt(c.getAllKeys());for(let h of u)h!==ks&&c.delete(h);n&&n.state&&c.put(n,ks);for(let[h,d]of e)c.put(d,h);return c.put(a,1),await Vr(l),Um(),await zs(a.items,a.spaces),Gr(a.rev),a}async function yd(){let i=await Ft(ks);if(!i||!i.state)throw Error("\u6CA1\u6709\u53EF\u56DE\u6EDA\u7684\u81EA\u52A8\u5907\u4EFD");return fl(i.state,i.media||[],{saveRollback:!1})}var Bm=new Set([1,2,3]);function km(i){let e=new Uint8Array(i),t=[],n=32768;for(let s=0;s<e.length;s+=n)t.push(String.fromCharCode(...e.subarray(s,s+n)));return btoa(t.join(""))}function vd(i){if(typeof i!="string"||!i.length)throw Error("3D \u6A21\u578B\u7F16\u7801\u6570\u636E\u4E3A\u7A7A");let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);if(t.byteLength<12||new DataView(t.buffer).getUint32(0)!==1735152710)throw Error("3D \u6A21\u578B\u4E8C\u8FDB\u5236\u5934\u6821\u9A8C\u5931\u8D25");return t.buffer}function di(i,e){if(typeof i!="string"||!/^data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+$/.test(i))throw Error(`\u5907\u4EFD\u5A92\u4F53\u6587\u4EF6\u635F\u574F\uFF08${e}\uFF09`);let t=ts(i);if(!t||t.size===0)throw Error(`\u65E0\u6CD5\u89E3\u7801\u5907\u4EFD\u56FE\u7247\uFF08${e}\uFF09`);return t}async function ta(i,{includeMeshes:e=!1}={}){let t={},n={},s=0,r=0;for(let a of i.items){let l={};if(a.hasPhoto){let c=await Ft(Ie("photo",a.id));c instanceof Blob&&(l.photo=await Hr(c),s++)}if(a.hasCut){let c=await Ft(Ie("cut",a.id));c instanceof Blob&&(l.cut=await Hr(c),s++)}if(a.hasExtra){let c=await Ft(Ie("extra",a.id));c instanceof Blob&&(l.extra=await Hr(c),s++)}if(e){let c=await Ft(Ie("mesh",a.id));c instanceof ArrayBuffer&&(l.mesh=km(c),r++)}Object.keys(l).length&&(t[String(a.id)]=l)}for(let a of i.spaces||[]){if(!a.hasPhoto)continue;let l=await Ft(Ie("space-photo",a.id));l instanceof Blob&&(n[String(a.id)]=await Hr(l),s++)}let o={...i,aiConfig:jh(i.aiConfig)};return{format:"mythings-backup",version:3,exportedAt:new Date().toISOString(),meta:{itemCount:i.items.length,noteCount:i.notes.length,spaceCount:(i.spaces||[]).length,mediaCount:s,meshCount:r},state:o,media:t,spaceMedia:n}}function zm(i){if(!i||typeof i!="object"||Array.isArray(i))throw Error("\u5907\u4EFD\u6587\u4EF6\u683C\u5F0F\u65E0\u6548\uFF08\u975E JSON \u5BF9\u8C61\uFF09");if(i.format!=="mythings-backup")throw Error("\u4E0D\u662F\u6709\u6548\u7684 mythings \u5907\u4EFD\u6587\u4EF6\uFF08format \u4E0D\u5339\u914D\uFF09");if(typeof i.version!="number"||!Bm.has(i.version))throw Error(`\u4E0D\u652F\u6301\u7684\u5907\u4EFD\u7248\u672C\uFF1A${String(i.version??"\u7F3A\u5931")}\uFF08\u4EC5\u652F\u6301 v1\uFF5Ev3\uFF09`);if(!i.state||typeof i.state!="object"||Array.isArray(i.state))throw Error("\u5907\u4EFD\u4E2D\u7F3A\u5C11 state \u6570\u636E");if(!Array.isArray(i.state.items))throw Error("\u5907\u4EFD\u4E2D\u7F3A\u5C11\u7269\u54C1\u5217\u8868 items");let e=i.state.items.map((c,u)=>{if(!c||typeof c!="object"||Array.isArray(c))throw Error(`\u5907\u4EFD\u6570\u636E\u635F\u574F\uFF1A\u7B2C ${u+1} \u6761\u7269\u54C1\u4E0D\u662F\u6709\u6548\u5BF9\u8C61`);let h=Number(c.id);if(!Number.isInteger(h)||h<=0)throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u6761\u7269\u54C1\u7F3A\u5C11\u6709\u6548 id`);if(typeof c.name!="string"||!c.name.trim())throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u6761\u7269\u54C1\u7F3A\u5C11\u540D\u79F0`);if(typeof c.loc!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u6761\u7269\u54C1\u7F3A\u5C11\u4F4D\u7F6E\u5B57\u6BB5`);return{...c,id:h}});if(i.state.notes!==void 0&&!Array.isArray(i.state.notes))throw Error("\u5907\u4EFD\u4E2D notes \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let t=(i.state.notes||[]).map((c,u)=>{if(!c||typeof c!="object"||typeof c.text!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u6761\u5907\u5FD8\u683C\u5F0F\u9519\u8BEF`);return{...c}});if(i.state.spaces!==void 0&&!Array.isArray(i.state.spaces))throw Error("\u5907\u4EFD\u4E2D spaces \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let n=Array.isArray(i.state.spaces)?i.state.spaces.map((c,u)=>{if(!c||typeof c!="object"||!c.id||typeof c.name!="string")throw Error(`\u5907\u4EFD\u6570\u636E\u4E0D\u5B8C\u6574\uFF1A\u7B2C ${u+1} \u4E2A\u7A7A\u95F4\u683C\u5F0F\u9519\u8BEF`);return{...c}}):null;if(i.meta&&typeof i.meta=="object"){if(typeof i.meta.itemCount=="number"&&i.meta.itemCount!==e.length)throw Error(`\u5907\u4EFD\u5B8C\u6574\u6027\u6821\u9A8C\u5931\u8D25\uFF1A\u58F0\u660E ${i.meta.itemCount} \u4EF6\u7269\u54C1\uFF0C\u5B9E\u9645\u4E3A ${e.length} \u4EF6`);if(typeof i.meta.noteCount=="number"&&i.meta.noteCount!==t.length)throw Error(`\u5907\u4EFD\u5B8C\u6574\u6027\u6821\u9A8C\u5931\u8D25\uFF1A\u58F0\u660E ${i.meta.noteCount} \u6761\u5907\u5FD8\uFF0C\u5B9E\u9645\u4E3A ${t.length} \u6761`)}if(i.media!==void 0&&(typeof i.media!="object"||Array.isArray(i.media)))throw Error("\u5907\u4EFD\u4E2D media \u5B57\u6BB5\u683C\u5F0F\u65E0\u6548");let s=i.media||{},r=0,o=0;for(let[c,u]of Object.entries(s)){if(!u||typeof u!="object")throw Error(`\u5907\u4EFD\u5A92\u4F53\u7D22\u5F15 #${c} \u635F\u574F`);u.photo!==void 0&&(di(u.photo,`\u7269\u54C1#${c}\u539F\u56FE`),r++),u.cut!==void 0&&(di(u.cut,`\u7269\u54C1#${c}\u62A0\u56FE`),r++),u.extra!==void 0&&(di(u.extra,`\u7269\u54C1#${c}\u9644\u56FE`),r++),u.mesh!==void 0&&(vd(u.mesh),o++)}let a=i.spaceMedia&&typeof i.spaceMedia=="object"?i.spaceMedia:{};for(let[c,u]of Object.entries(a))di(u,`\u7A7A\u95F4#${c}\u7167\u7247`),r++;let l=Array.isArray(i.state.categories)&&i.state.categories.length?[...new Set(i.state.categories.map(c=>String(c).trim()).filter(Boolean))]:[...Sn];return{version:i.version,exportedAt:typeof i.exportedAt=="string"?i.exportedAt:"",items:e,notes:t,spaces:n,categories:l,dueThreshold:Number(i.state.dueThreshold)||30,media:s,spaceMedia:a,summary:{itemCount:e.length,noteCount:t.length,spaceCount:n?n.length:0,imageCount:r,meshCount:o,sampleNames:e.slice(0,5).map(c=>c.name)}}}function bd(i){let e;try{e=JSON.parse(i)}catch{throw Error("\u5907\u4EFD\u6587\u4EF6\u4E0D\u662F\u5408\u6CD5\u7684 JSON \u6587\u672C")}return zm(e)}function Hm(i,e){let t=Math.max(i.next||1,...i.items.map(f=>Number(f.id)||0),0)+1,n=new Map,s=[];for(let f of e.items){let g=t++;n.set(f.id,g),s.push({...f,id:g,demo:!1})}let r=new Set(i.notes.map(f=>f.id)),o=Date.now(),a=e.notes.map(f=>{let g=f.id;return(!g||r.has(g))&&(g=o++),r.add(g),{...f,id:g,link:f.link&&n.has(f.link)?n.get(f.link):0}}),l=i.spaces||Fs(),c=new Set(l.map(f=>f.id)),u=[...l],h=[];for(let f of e.spaces||[])c.has(f.id)||(u.push({...f}),c.add(f.id),h.push(f.id));let d=[...new Set([...i.categories,...e.categories])];return{state:{...i,version:3,next:t,categories:d,spaces:u,items:[...s,...i.items],notes:[...a,...i.notes]},idMap:n,addedSpaceIds:h}}async function Md(i,e,t="merge"){let n=[],s=async(g,x)=>{let m=e.media[String(g)];if(m){if(m.photo){let p=di(m.photo,`\u7269\u54C1#${g}\u539F\u56FE`);n.push([Ie("photo",x),p]);let M=await Os(p).catch(()=>null);M&&n.push([Ie("thumb",x),M])}m.cut&&n.push([Ie("cut",x),di(m.cut,`\u7269\u54C1#${g}\u62A0\u56FE`)]),m.extra&&n.push([Ie("extra",x),di(m.extra,`\u7269\u54C1#${g}\u9644\u56FE`)]),m.mesh&&n.push([Ie("mesh",x),vd(m.mesh)])}};if(t==="replace"){if(e.items.length===0&&i.items.length>0)throw Error("\u62D2\u7EDD\u7528\u7A7A\u7269\u54C1\u5907\u4EFD\u8986\u76D6\u73B0\u6709\u6570\u636E\uFF0C\u8BF7\u68C0\u67E5\u5907\u4EFD\u6587\u4EF6");for(let p of e.items)await s(p.id,p.id);for(let[p,M]of Object.entries(e.spaceMedia||{}))n.push([Ie("space-photo",p),di(M,`\u7A7A\u95F4#${p}`)]);let x={version:3,next:e.items.reduce((p,M)=>Math.max(p,Number(M.id)||0),0)+1,categories:e.categories,dueThreshold:e.dueThreshold,spaces:e.spaces||Fs(),items:e.items,notes:e.notes};return{state:await fl(x,n,{saveRollback:!0}),importedItems:e.items.length,importedNotes:e.notes.length}}let r=await Ft(1),o=r?Kn(r):i,{state:a,idMap:l,addedSpaceIds:c}=Hm(o,e);for(let[g,x]of l.entries())await s(g,x);for(let g of c){let x=e.spaceMedia?.[g];x&&n.push([Ie("space-photo",g),di(x,`\u7A7A\u95F4#${g}`)])}let u=Kn({...a,rev:(o.rev||1)+1}),d=(await sn()).transaction("data","readwrite"),f=d.objectStore("data");for(let[g,x]of n)f.put(x,g);return f.put(u,1),await new Promise((g,x)=>{d.oncomplete=g,d.onabort=()=>x(d.error||Error("\u5BFC\u5165\u5931\u8D25\uFF0C\u5B58\u50A8\u7A7A\u95F4\u53EF\u80FD\u4E0D\u8DB3")),d.onerror=()=>x(d.error||Error("\u5BFC\u5165\u5931\u8D25"))}),await zs(u.items,u.spaces),Gr(u.rev),{state:u,importedItems:e.items.length,importedNotes:e.notes.length}}function Hs(i){return String(i??"").replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n")}function na(i){let e=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//mythings//Local Inventory//ZH","CALSCALE:GREGORIAN"],t=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z");for(let n of i.items){let s=n.status||"normal";if(s==="used"||s==="archived")continue;let r=bt(n,i.dueThreshold||30);if(!r.date)continue;let o=r.date.replace(/-/g,""),a=r.source==="pao"?"[\u5F00\u5C01\u5230\u671F]":"[\u5230\u671F]";e.push("BEGIN:VEVENT",`UID:mythings-item-${n.id}@local`,`DTSTAMP:${t}`,`DTSTART;VALUE=DATE:${o}`,`SUMMARY:${Hs(`${a} ${n.name}`)}`,`LOCATION:${Hs(n.loc)}`,`DESCRIPTION:${Hs(`\u5206\u7C7B\uFF1A${n.cat}${r.source==="pao"?`
\u5F00\u5C01\u65E5\u671F\uFF1A${n.openedAt}\uFF08${n.paoMonths}\u4E2A\u6708\uFF09`:""}${n.memo?`
\u5907\u6CE8\uFF1A`+n.memo:""}`)}`,"END:VEVENT")}for(let n of i.notes){if(n.done||!n.when)continue;let s=n.when.replace(/[-:]/g,"")+"00",r=i.items.find(a=>a.id===n.link),o=zr(n.repeat);e.push("BEGIN:VEVENT",`UID:mythings-note-${n.id}@local`,`DTSTAMP:${t}`,`DTSTART:${s}`,...o.rrule?[`RRULE:${o.rrule}`]:[],`SUMMARY:${Hs(`[\u5907\u5FD8] ${n.text}`)}`,...r?[`LOCATION:${Hs(r.loc)}`]:[],`DESCRIPTION:${Hs(r?`\u5173\u8054\u7269\u54C1\uFF1A${r.name}`:"mythings \u5907\u5FD8")}`,"END:VEVENT")}return e.push("END:VCALENDAR"),e.join(`\r
`)+`\r
`}function Vs(i,e){let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}function ia(){return`mythings-backup-${mt()}.json`}var sa="http://127.0.0.1:47831",Vm={idle:"\u5C31\u7EEA",starting:"\u6B63\u5728\u542F\u52A8\u5EFA\u6A21\u8FDB\u7A0B\u2026",loading_model:"\u6B63\u5728\u52A0\u8F7D TripoSR \u6743\u91CD\u2026",reconstructing:"\u6B63\u5728\u8FDB\u884C\u5355\u56FE 3D \u91CD\u5EFA\u2026",extracting_mesh:"\u6B63\u5728\u63D0\u53D6\u4E09\u7EF4\u7F51\u683C\u4E0E\u5E73\u6ED1\u2026",exporting:"\u6B63\u5728\u5BFC\u51FA GLB \u6A21\u578B\u2026",cancelling:"\u6B63\u5728\u53D6\u6D88\u2026"};function Sd(i,e){let t=Vm[i]||"\u6B63\u5728\u672C\u673A\u5EFA\u6A21\u2026";return e>0?`${t} (${Math.round(e)}s)`:t}function pl(){return new Promise((i,e)=>{let t=document.createElement("script");t.onload=()=>{t.remove(),window.localModelKey?i(window.localModelKey):e(Error("\u542F\u52A8\u670D\u52A1"))},t.onerror=()=>{t.remove(),e(Error("\u542F\u52A8\u670D\u52A1"))},t.src="local3d/session.js?v="+Date.now(),document.head.append(t)})}async function ml(){try{let i=await fetch(`${sa}/health`,{signal:AbortSignal.timeout(1500)});return i.ok?await i.json():{ok:!1}}catch{return{ok:!1}}}async function wd(){let i=await pl();return(await fetch(`${sa}/cancel`,{method:"POST",headers:{"X-Mythings":i},signal:AbortSignal.timeout(5e3)})).ok}async function Td(){let i=await pl();return(await fetch(`${sa}/shutdown`,{method:"POST",headers:{"X-Mythings":i},signal:AbortSignal.timeout(5e3)})).ok}async function Ed(i,{onProgress:e,signal:t}={}){let n=await pl(),s=(i.hasCut?await Ft(Ie("cut",i.id)):null)||await Ft(Ie("photo",i.id));if(!(s instanceof Blob))throw Error("\u627E\u4E0D\u5230\u7269\u54C1\u7167\u7247\u6570\u636E");let r=null;typeof e=="function"&&(r=setInterval(async()=>{let l=await ml();l.ok&&l.busy&&e(l.stage,l.elapsed)},1200));let o=t?AbortSignal.any([t,AbortSignal.timeout(25e4)]):AbortSignal.timeout(25e4);try{let a=await fetch(`${sa}/generate`,{method:"POST",headers:{"X-Mythings":n},body:s,signal:o});if(!a.ok)throw a.status===499?Error("\u5DF2\u53D6\u6D88\u5EFA\u6A21"):a.status===409?Error("\u6B63\u5728\u751F\u6210\u5176\u4ED6\u6A21\u578B\uFF0C\u8BF7\u7A0D\u5019"):a.status===403?Error("\u542F\u52A8\u670D\u52A1"):a.status===504?Error("\u5EFA\u6A21\u8D85\u65F6\uFF0C\u8BF7\u68C0\u67E5\u663E\u5B58\u6216\u91CD\u8BD5"):Error("\u5EFA\u6A21\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7167\u7247\u548C\u663E\u5B58\u540E\u91CD\u8BD5");let l=await a.arrayBuffer();if(l.byteLength<12||new DataView(l).getUint32(0)!==1735152710)throw Error("\u6A21\u578B\u6570\u636E\u5F02\u5E38");return await md(i,l),l}finally{r&&clearInterval(r)}}var is=null,gl=new Set;typeof window<"u"&&(window.addEventListener("beforeinstallprompt",i=>{i.preventDefault(),is=i;for(let e of gl)e(!0)}),window.addEventListener("appinstalled",()=>{is=null;for(let i of gl)i(!1)}));function Wr(){if(typeof window>"u")return"node";let i=window.Capacitor;if(i&&typeof i.getPlatform=="function"){let e=i.getPlatform();if(e==="android"||e==="ios")return e}return typeof matchMedia=="function"&&(matchMedia("(display-mode: standalone)").matches||window.navigator?.standalone)?"pwa":location.protocol==="file:"?"file":"web"}function Gs(){let i=Wr();return i==="android"||i==="ios"}function Ad(){return!!is}async function Cd(){if(!is)return"unavailable";is.prompt();let i=await is.userChoice;is=null;for(let e of gl)e(!1);return i?.outcome||"dismissed"}function ra(i="light"){try{let e=window.Capacitor?.Plugins?.Haptics;if(e?.impact){e.impact({style:i==="medium"?"MEDIUM":"LIGHT"});return}typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(i==="medium"?18:10)}catch{}}async function Rd(){if(typeof navigator>"u"||!("serviceWorker"in navigator)||location.protocol!=="http:"&&location.protocol!=="https:"||Gs())return null;try{return await navigator.serviceWorker.register("./sw.js",{scope:"./"})}catch{return null}}function xl(i,e=mt()){let t=[],n=Date.parse(e+"T09:00:00");for(let s of i.items||[]){let r=s.status||"normal";if(r==="used"||r==="archived")continue;let o=bt(s,i.dueThreshold||30);if(o.date){let a=Pt(o.date,e),l=s.cat==="\u836F\u54C1"?"\u{1F48A}":s.cat==="\u7F8E\u5986"?"\u{1F9F4}":"\u23F3",c=o.source==="pao"?"\u5F00\u5C01\u4F7F\u7528\u671F":"\u6709\u6548\u671F";a<=o.threshold?t.push({id:1e5+Number(s.id),kind:"expiry",at:`${e}T09:00`,title:a<0?`${l} \u7269\u54C1\u5DF2\u8FC7\u671F`:`${l} \u7269\u54C1\u5373\u5C06\u8FC7\u671F`,body:`${s.name}\uFF08${c}\uFF09${Ht(o.date,e)}
\u5B58\u653E\u4F4D\u7F6E\uFF1A${s.loc}`,itemId:s.id,urgent:a<=7}):o.remindDate&&o.remindDate>e&&t.push({id:1e5+Number(s.id),kind:"expiry",at:`${o.remindDate}T09:00`,title:`${l} \u7269\u54C1\u5373\u5C06\u8FC7\u671F`,body:`${s.name}\uFF08${c}\uFF09\u5C06\u4E8E ${o.date} \u5230\u671F
\u5B58\u653E\u4F4D\u7F6E\uFF1A${s.loc}`,itemId:s.id,urgent:!1})}if(r==="lent"&&s.returnBy){let a=Pt(s.returnBy,e);a<=3&&t.push({id:2e5+Number(s.id),kind:"lent",at:`${s.returnBy>=e?s.returnBy:e}T10:00`,title:"\u{1F7E1} \u501F\u51FA\u5F52\u8FD8\u63D0\u9192",body:`${s.name}\uFF08\u501F\u7ED9 ${s.lentTo||"\u670B\u53CB"}\uFF09\u9884\u8BA1 ${s.returnBy} \u5F52\u8FD8`,itemId:s.id,urgent:a<=0})}}for(let s of i.notes||[]){if(s.done||!s.when)continue;let r=Date.parse(s.when);if(!Number.isFinite(r)||r<n-864e5*30)continue;let o=(i.items||[]).find(a=>a.id===s.link);t.push({id:3e5+Math.abs(Number(s.id))%9e4,kind:"note",at:s.when,repeat:s.repeat||"none",title:"\u{1F4DD} mythings \u5907\u5FD8\u63D0\u9192",body:o?`${s.text}
\u5173\u8054\u7269\u54C1\uFF1A${o.name}\uFF08${o.loc}\uFF09`:s.text,noteId:s.id,urgent:r<=n+864e5})}return t.sort((s,r)=>s.at.localeCompare(r.at))}async function Id(i){let e=window.Capacitor?.Plugins?.LocalNotifications;if(!e)return{mode:"web",scheduled:0};try{let t=await e.getPending();if(t?.notifications?.length&&await e.cancel({notifications:t.notifications.map(a=>({id:a.id}))}),!i.notificationsEnabled)return{mode:"native",scheduled:0};if((await e.requestPermissions())?.display!=="granted")return{mode:"native",scheduled:0,denied:!0};let s=xl(i),r=Date.now(),o=s.map(a=>{let l=new Date(a.at);if(!Number.isFinite(l.getTime()))return null;let c=l.getTime()<=r?new Date(r+15e3):l,u=a.repeat==="daily"?{every:"day"}:a.repeat==="weekly"?{every:"week"}:a.repeat==="monthly"?{every:"month"}:a.repeat==="yearly"?{every:"year"}:{};return{id:a.id,title:a.title,body:a.body,schedule:{at:c,allowWhileIdle:!0,...u}}}).filter(Boolean).slice(0,60);return o.length&&await e.schedule({notifications:o}),{mode:"native",scheduled:o.length}}catch{return{mode:"native",scheduled:0,error:!0}}}var Pd="mythings-notified-v1";function Ui(){return Gs()?!!window.Capacitor?.Plugins?.LocalNotifications:typeof Notification<"u"&&location.protocol!=="file:"}function _l(){return Gs()?"native":Ui()?Notification.permission:"unsupported"}async function yl(){return Gs()?(await window.Capacitor?.Plugins?.LocalNotifications?.requestPermissions?.())?.display==="granted"?"granted":"denied":Ui()?Notification.permission==="granted"?"granted":Notification.requestPermission():"unsupported"}async function $r(i){if(Gs())return Id(i);let e=vl(i);return{mode:Wr(),dispatched:e}}function Gm(){try{let i=JSON.parse(localStorage.getItem(Pd)||"{}");return i.day!==mt()?new Set:new Set(Array.isArray(i.ids)?i.ids:[])}catch{return new Set}}function Wm(i){try{localStorage.setItem(Pd,JSON.stringify({day:mt(),ids:[...i]}))}catch{}}function Ld(){return!Ui()||Notification.permission!=="granted"?!1:(new Notification("mythings \u63D0\u9192\u6D4B\u8BD5",{body:"\u684C\u9762\u63D0\u9192\u5DF2\u5F00\u542F\uFF01\u9875\u9762\u8FD0\u884C\u65F6\u5C06\u81EA\u52A8\u63A8\u9001\u7269\u54C1\u5230\u671F\u4E0E\u5907\u5FD8\u63D0\u9192\u3002"}),!0)}function vl(i){if(!i?.notificationsEnabled||!Ui()||Notification.permission!=="granted")return 0;let e=Gm(),t=new Date,n=0;for(let s of i.items||[]){let r=s.status||"normal";if(r==="used"||r==="archived")continue;let o=bt(s,i.dueThreshold||30);if(!o.date)continue;let a=Pt(o.date);if(a>o.threshold)continue;let l=`item:${s.id}:${o.date}`;if(e.has(l))continue;e.add(l);let c=s.cat==="\u836F\u54C1"?"\u{1F48A}":s.cat==="\u7F8E\u5986"?"\u{1F9F4}":"\u23F3",u=a<0?`${c} \u7269\u54C1\u5DF2\u8FC7\u671F`:`${c} \u7269\u54C1\u5373\u5C06\u8FC7\u671F`,h=o.source==="pao"?"\u5F00\u5C01\u4F7F\u7528\u671F":"\u6709\u6548\u671F";new Notification(u,{body:`${s.name}\uFF08${h}\uFF09${Ht(o.date)}
\u5B58\u653E\u4F4D\u7F6E\uFF1A${s.loc}`}),n++}for(let s of i.notes||[]){if(s.done||!s.when)continue;let r=Date.parse(s.when);if(!Number.isFinite(r)||r>t.getTime())continue;let o=`note:${s.id}:${s.when}`;if(e.has(o))continue;e.add(o);let a=(i.items||[]).find(l=>l.id===s.link);new Notification("\u{1F4DD} mythings \u5907\u5FD8\u63D0\u9192",{body:a?`${s.text}
\u5173\u8054\u7269\u54C1\uFF1A${a.name}\uFF08${a.loc}\uFF09`:s.text}),n++}return n>0&&Wm(e),n}function $m(i,e,t){let{modal:n,getState:s,openModal:r,toast:o,onStateReplaced:a}=t,l=i.summary,c=i.exportedAt?new Date(i.exportedAt).toLocaleString("zh-CN"):"\u672A\u77E5\u65F6\u95F4";r(e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165",`<div class="settings">
      <div class="settingGroup">
        <h3>\u5907\u4EFD\u6587\u4EF6\u6821\u9A8C\u901A\u8FC7 \u2713</h3>
        <div class="field"><span>\u5907\u4EFD\u7248\u672C</span><b>v${i.version}</b></div>
        <div class="field"><span>\u5BFC\u51FA\u65F6\u95F4</span><b>${ee(c)}</b></div>
        <div class="field"><span>\u7269\u54C1 / \u5907\u5FD8 / \u7A7A\u95F4</span><b>${l.itemCount} \u4EF6 \xB7 ${l.noteCount} \u6761 \xB7 ${l.spaceCount} \u4E2A</b></div>
        <div class="field"><span>\u56FE\u7247 / 3D \u6A21\u578B</span><b>${l.imageCount} \u4EFD \xB7 ${l.meshCount} \u4E2A</b></div>
        ${l.sampleNames.length?`<p class="scanHelp" style="margin-top:10px">\u793A\u4F8B\u7269\u54C1\uFF1A${ee(l.sampleNames.join("\u3001"))}${l.itemCount>5?" \u7B49":""}</p>`:""}
      </div>
      <p class="scanHelp">${e==="replace"?"\u26A0\uFE0F \u8986\u76D6\u6062\u590D\u5C06\u66FF\u6362\u5F53\u524D\u6570\u636E\u3002\u7CFB\u7EDF\u4F1A\u5148\u81EA\u52A8\u4FDD\u5B58\u4E00\u4EFD\u56DE\u6EDA\u5FEB\u7167\uFF0C\u5982\u53D1\u73B0\u8BEF\u64CD\u4F5C\u53EF\u5728\u300C\u6570\u636E\u4E0E\u8BBE\u7F6E\u300D\u4E2D\u4E00\u952E\u56DE\u6EDA\u3002":"\u5408\u5E76\u5BFC\u5165\u4F1A\u628A\u5907\u4EFD\u4E2D\u7684\u7269\u54C1\u3001\u7A7A\u95F4\u4E0E\u5907\u5FD8\u8FFD\u52A0\u5230\u5F53\u524D\u6536\u85CF\u4E2D\uFF0C\u4E0D\u4F1A\u5220\u9664\u73B0\u6709\u5185\u5BB9\u3002"}</p>
      <div class="row wrapRow">
        <button type="button" class="soft" id="cancelImport">\u53D6\u6D88</button>
        <button type="button" class="${e==="replace"?"primary dangerBg":"primary"}" id="confirmImport">${e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165"}</button>
      </div>
    </div>`),n.querySelector("#cancelImport").onclick=()=>bl(t),n.querySelector("#confirmImport").onclick=async()=>{let u=n.querySelector("#confirmImport");u.disabled=!0,u.textContent="\u5BFC\u5165\u4E2D\u2026";try{let h=await Md(s(),i,e);a(h.state,`\u5DF2${e==="replace"?"\u6062\u590D":"\u5BFC\u5165"} ${h.importedItems} \u4EF6\u7269\u54C1\u548C ${h.importedNotes} \u6761\u5907\u5FD8`)}catch(h){o("\u5BFC\u5165\u5931\u8D25\uFF1A"+h.message),u.disabled=!1,u.textContent=e==="replace"?"\u786E\u8BA4\u8986\u76D6\u6062\u590D":"\u786E\u8BA4\u5408\u5E76\u5BFC\u5165"}}}function bl(i){let{modal:e,getState:t,openModal:n,toast:s,onStateReplaced:r,onMutate:o}=i,a=t(),l=location.protocol==="file:",c=a.album||{title:"\u6211\u7684\u6536\u85CF",subtitle:"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361",cover:"aurora"},u={...Di,...a.aiConfig||{}};n("\u6570\u636E\u4E0E\u8BBE\u7F6E",`<div class="settings">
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
              ${jo.map(_=>`<option value="${_.key}" ${c.cover===_.key?"selected":""}>${_.label}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="row wrapRow">
          <label>\u6536\u85CF\u518C\u6807\u9898<input id="albumTitleInput" maxlength="24" value="${ee(c.title)}"></label>
          <label>\u526F\u6807\u9898<input id="albumSubInput" maxlength="50" value="${ee(c.subtitle)}"></label>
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
          <input type="checkbox" id="toggleNotify" ${a.notificationsEnabled?"checked":""} ${Ui()?"":"disabled"}>
          \u5F00\u542F\u6D4F\u89C8\u5668\u684C\u9762\u63D0\u9192\u901A\u77E5\uFF08\u5E94\u7528\u6253\u5F00\u671F\u95F4\u81EA\u52A8\u63A8\u9001\u4E34\u671F\u4E0E\u5230\u671F\u5907\u5FD8\uFF09
        </label>
        <p class="scanHelp" id="notifyStatus">${Ui()?_l()==="denied"?"\u6D4F\u89C8\u5668\u5DF2\u62D2\u7EDD\u901A\u77E5\u6743\u9650\uFF0C\u8BF7\u5728\u5730\u5740\u680F\u5DE6\u4FA7\u7AD9\u70B9\u8BBE\u7F6E\u4E2D\u624B\u52A8\u5141\u8BB8\u3002":a.notificationsEnabled&&_l()==="granted"?"\u684C\u9762\u63D0\u9192\u5DF2\u5F00\u542F \u2713\uFF08\u5173\u95ED\u6D4F\u89C8\u5668\u540E\u6682\u4E0D\u63A8\u9001\uFF0C\u79FB\u52A8\u7AEF\u79BB\u7EBF\u63A8\u9001\u5C06\u5728\u72EC\u7ACB App \u7248\u63D0\u4F9B\uFF09":"\u5F00\u542F\u540E\u53EF\u5728\u9875\u9762\u8FD0\u884C\u65F6\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5\u3002":"\u5F53\u524D\u4EE5 file:// \u6253\u5F00\uFF0C\u6D4F\u89C8\u5668\u9650\u5236\u901A\u77E5 API\uFF1B\u901A\u8FC7\u300C\u542F\u52A8mythings.cmd\u300D\u6253\u5F00 127.0.0.1 \u540E\u5373\u53EF\u5F00\u542F\u3002"}</p>
        ${Ui()?'<div class="row wrapRow"><button type="button" class="soft slim" id="testNotify">\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5</button></div>':""}
        <details id="schedulePreview" style="margin-top:8px">
          <summary style="cursor:pointer;font-size:13px;color:var(--muted)">\u67E5\u770B\u5373\u5C06\u89E6\u53D1\u7684\u63D0\u9192\u8BA1\u5212\u961F\u5217</summary>
          <div id="scheduleList" class="scanHelp" style="margin-top:6px"></div>
        </details>
      </section>

      <section class="settingGroup">
        <h3>\u{1F4F1} \u79FB\u52A8\u7AEF\u5B89\u88C5\u4E0E\u72EC\u7ACB App\uFF08PWA / Capacitor\uFF09</h3>
        <p class="scanHelp">\u5F53\u524D\u8FD0\u884C\u73AF\u5883\uFF1A<b>${ee(Wr().toUpperCase())}</b>\u3002\u5728\u624B\u673A\u6D4F\u89C8\u5668\u4E2D\u53EF\u5C06 mythings \u5B89\u88C5\u5230\u4E3B\u5C4F\u5E55\u79BB\u7EBF\u4F7F\u7528\uFF1B\u539F\u751F Android/iOS \u5B89\u88C5\u5305\u652F\u6301\u79BB\u7EBF\u7CFB\u7EDF\u7EA7\u672C\u5730\u901A\u77E5\uFF08\u8BE6\u89C1 MOBILE.md\uFF09\u3002</p>
        <div class="row wrapRow">
          <button type="button" class="primary slim" id="installPwaBtn" ${Ad()?"":"hidden"}>\u{1F4F2} \u5B89\u88C5\u5230\u4E3B\u5C4F\u5E55 / \u684C\u9762</button>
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
        <h3>\u{1F916} \u667A\u80FD\u8BC6\u522B\u6A21\u5F0F\uFF08\u672C\u5730 / \u4E91\u7AEF\uFF09</h3>
        <label>\u8BC6\u522B\u5F15\u64CE
          <select id="aiModeSelect">
            <option value="local" ${u.mode==="local"?"selected":""}>\u672C\u5730\u79BB\u7EBF\u8BC6\u522B\uFF08\u9ED8\u8BA4 \xB7 \u96F6\u8D39\u7528\u3001\u7167\u7247\u4E0D\u51FA\u672C\u673A\uFF09</option>
            <option value="cloud" ${u.mode==="cloud"?"selected":""}>\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\uFF08\u652F\u6301\u54C1\u724C\u578B\u53F7\u4E0E\u590D\u6742\u5305\u88C5\uFF0C\u5931\u8D25\u81EA\u52A8\u56DE\u9000\u672C\u5730\uFF09</option>
          </select>
        </label>
        <div id="cloudAiFields" ${u.mode==="cloud"?"":"hidden"}>
          <label>OpenAI \u517C\u5BB9\u63A5\u53E3\u5730\u5740
            <input id="aiEndpoint" type="url" placeholder="https://api.openai.com/v1/chat/completions" value="${ee(u.endpoint)}">
          </label>
          <div class="row wrapRow">
            <label>\u89C6\u89C9\u6A21\u578B\u540D
              <input id="aiModel" placeholder="gpt-4o-mini" value="${ee(u.model)}">
            </label>
            <label>API Key\uFF08\u4EC5\u5B58\u672C\u673A\u6D4F\u89C8\u5668\uFF0C\u4E0D\u968F\u5907\u4EFD\u5BFC\u51FA\uFF09
              <input id="aiKey" type="password" placeholder="sk-..." value="${ee(u.apiKey)}">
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
    </div>`);let h=()=>{let _=t(),T=e.querySelector("#catList");T&&(T.innerHTML=_.categories.map(v=>`<span class="tag">${ee(v)}${v!=="\u5176\u4ED6"?`<button type="button" class="tagDel" data-del-cat="${ee(v)}" aria-label="\u5220\u9664\u5206\u7C7B ${ee(v)}">\xD7</button>`:""}</span>`).join(""),T.querySelectorAll("[data-del-cat]").forEach(v=>{v.onclick=async()=>{let C=v.dataset.delCat;await o(I=>{let S=I.categories.filter(w=>w!==C);return S.length||S.push(...Sn),{...I,categories:S,items:I.items.map(w=>w.cat===C?{...w,cat:"\u5176\u4ED6"}:w)}},`\u5DF2\u5220\u9664\u5206\u7C7B\u300C${C}\u300D`,{keepModal:!0}),h()}}))};h(),e.querySelector("#addCatBtn").onclick=async()=>{let _=e.querySelector("#newCatInput"),T=_.value.trim();if(T){if(t().categories.includes(T)){s("\u8BE5\u5206\u7C7B\u5DF2\u5B58\u5728");return}await o(v=>({...v,categories:[...new Set([...v.categories,T])]}),`\u5DF2\u6DFB\u52A0\u5206\u7C7B\u300C${T}\u300D`,{keepModal:!0}),_.value="",h()}},e.querySelector("#saveDueDays").onclick=async()=>{let _=Math.min(365,Math.max(1,Math.round(Number(e.querySelector("#dueDays").value)||30)));await o(T=>({...T,dueThreshold:_}),`\u5DF2\u8BBE\u7F6E\u63D0\u524D ${_} \u5929\u63D0\u9192`,{keepModal:!0})};let d=e.querySelector("#toggleNotify");d&&(d.onchange=async()=>{let _=d.checked;if(_&&await yl()!=="granted"){d.checked=!1,s("\u672A\u83B7\u5F97\u6D4F\u89C8\u5668\u901A\u77E5\u6743\u9650");return}await o(T=>({...T,notificationsEnabled:_}),_?"\u5DF2\u5F00\u542F\u63D0\u9192\u901A\u77E5\u5E76\u66F4\u65B0\u8BA1\u5212\u961F\u5217":"\u5DF2\u5173\u95ED\u63D0\u9192\u901A\u77E5",{keepModal:!0}),$r(t())});let f=e.querySelector("#scheduleList");if(f){let _=xl(t()).slice(0,8);f.innerHTML=_.length?_.map(T=>`<div class="field" style="padding:6px 0"><span>${ee(T.title)}</span><b>${ee(T.at.replace("T"," "))}</b></div>`).join(""):"\u6682\u65E0\u5F85\u89E6\u53D1\u7684\u63D0\u9192\u8BA1\u5212\u3002"}let g=e.querySelector("#installPwaBtn");g&&(g.onclick=async()=>{await Cd()==="accepted"&&(g.hidden=!0,s("\u5DF2\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55"))});let x=e.querySelector("#testNotify");x&&(x.onclick=async()=>{if(await yl()!=="granted"){s("\u8BF7\u5148\u5141\u8BB8\u6D4F\u89C8\u5668\u901A\u77E5\u6743\u9650");return}Ld(),s("\u5DF2\u53D1\u9001\u6D4B\u8BD5\u901A\u77E5")}),e.querySelector("#exportBackup").onclick=async()=>{let _=e.querySelector("#exportBackup");_.disabled=!0,_.textContent="\u6253\u5305\u4E2D\u2026";try{let T=e.querySelector("#includeMeshes").checked,v=await ta(t(),{includeMeshes:T}),C=new Blob([JSON.stringify(v)],{type:"application/json"});Vs(C,ia()),s("\u5907\u4EFD\u6587\u4EF6\u5DF2\u5BFC\u51FA")}catch(T){s("\u5BFC\u51FA\u5931\u8D25\uFF1A"+T.message)}finally{_.disabled=!1,_.textContent="\u5BFC\u51FA\u5907\u4EFD (.json)"}};let m=_=>{let T=document.createElement("input");T.type="file",T.accept=".json,application/json",T.onchange=async()=>{if(T.files?.length)try{let v=await T.files[0].text(),C=bd(v);$m(C,_,i)}catch(v){s("\u5907\u4EFD\u6821\u9A8C\u5931\u8D25\uFF1A"+v.message)}},T.click()};e.querySelector("#importMerge").onclick=()=>m("merge"),e.querySelector("#importReplace").onclick=()=>m("replace"),_d().then(_=>{let T=e.querySelector("#rollbackRow"),v=e.querySelector("#rollbackBtn");if(!_||!T||!v)return;let C=new Date(_.savedAt).toLocaleString("zh-CN");v.textContent=`\u21A9 \u56DE\u6EDA\u81F3\u8986\u76D6\u524D\u81EA\u52A8\u5907\u4EFD\uFF08${C} \xB7 ${_.itemCount} \u4EF6\u7269\u54C1\uFF09`,T.hidden=!1,v.onclick=async()=>{v.disabled=!0;try{let I=await yd();r(I,"\u5DF2\u56DE\u6EDA\u81F3\u8986\u76D6\u524D\u7684\u81EA\u52A8\u5907\u4EFD")}catch(I){s("\u56DE\u6EDA\u5931\u8D25\uFF1A"+I.message),v.disabled=!1}}}).catch(()=>{}),e.querySelector("#exportIcs").onclick=()=>{let _=na(t());Vs(new Blob([_],{type:"text/calendar;charset=utf-8"}),`mythings-reminders-${mt()}.ics`),s("\u65E5\u5386\u6587\u4EF6\u5DF2\u5BFC\u51FA")},e.querySelector("#saveAppearance").onclick=async()=>{let _=e.querySelector("#themeSelect").value,T=e.querySelector("#albumCoverSelect").value,v=e.querySelector("#albumTitleInput").value.trim()||"\u6211\u7684\u6536\u85CF",C=e.querySelector("#albumSubInput").value.trim()||"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361";await o(I=>({...I,theme:_,album:{title:v,subtitle:C,cover:T}}),"\u5916\u89C2\u4E0E\u6536\u85CF\u518C\u5C01\u9762\u5DF2\u66F4\u65B0",{keepModal:!0})};let p=e.querySelector("#aiModeSelect"),M=e.querySelector("#cloudAiFields");p.onchange=()=>{M.hidden=p.value!=="cloud"},e.querySelector("#saveAiConfig").onclick=async()=>{let _=p.value==="cloud"?"cloud":"local",T=e.querySelector("#aiEndpoint").value.trim()||Di.endpoint,v=e.querySelector("#aiModel").value.trim()||Di.model,C=e.querySelector("#aiKey").value.trim();if(_==="cloud"&&!C){s("\u4E91\u7AEF\u6A21\u5F0F\u9700\u8981\u586B\u5199 API Key");return}await o(I=>({...I,aiConfig:{mode:_,endpoint:T,model:v,apiKey:C}}),_==="cloud"?"\u5DF2\u5207\u6362\u81F3\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u6A21\u5F0F":"\u5DF2\u5207\u6362\u81F3\u672C\u5730\u79BB\u7EBF\u8BC6\u522B\u6A21\u5F0F",{keepModal:!0})};let b=()=>{gd().then(_=>{let T=e.querySelector("#storageInfo");T&&(T.textContent=`\u5171 ${t().items.length} \u4EF6\u7269\u54C1 \xB7 \u56FE\u7247\u7F13\u5B58 ${_.photoCount} \u4EFD (${ll(_.photoBytes)}) \xB7 3D \u6A21\u578B ${_.meshCount} \u4E2A (${ll(_.meshBytes)})`);let v=Qo(t(),_),C=e.querySelector("#achieveSummary"),I=e.querySelector("#achieveGrid");C&&(C.textContent=`\u5DF2\u89E3\u9501 ${v.unlockedCount} / ${v.totalCount}`),I&&(I.innerHTML=v.list.map(S=>`<div class="achieveCard ${S.unlocked?"unlocked":"locked"}">
                <span class="achieveIcon">${S.icon}</span>
                <div><b>${ee(S.title)}</b><small>${ee(S.desc)} \xB7 ${ee(S.progress)}</small></div>
              </div>`).join(""))}).catch(()=>{})};b(),e.querySelector("#clearMeshes").onclick=async()=>{let _=await xd();s(_?`\u5DF2\u6E05\u7406 ${_} \u4E2A 3D \u6A21\u578B\u7F13\u5B58`:"\u5F53\u524D\u6CA1\u6709 3D \u6A21\u578B\u7F13\u5B58"),b()},ml().then(_=>{let T=e.querySelector("#serviceInfo"),v=e.querySelector("#stopLocal3d");T&&(_.ok?(T.textContent=`\u672C\u5730 3D \u670D\u52A1\u8FD0\u884C\u4E2D\uFF08PID ${_.pid}\uFF0C\u72B6\u6001\uFF1A${_.busy?"\u5EFA\u6A21\u4E2D":"\u7A7A\u95F2"}\uFF09`,v.hidden=!1,v.onclick=async()=>{try{await Td(),T.textContent="\u672C\u5730 3D \u670D\u52A1\u5DF2\u5B89\u5168\u5173\u95ED",v.hidden=!0,s("\u672C\u5730 3D \u670D\u52A1\u5DF2\u5173\u95ED")}catch{s("\u5173\u95ED\u670D\u52A1\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6743\u9650\u6216\u4F7F\u7528\u505C\u6B62\u811A\u672C")}}):T.textContent="\u672C\u5730 3D \u670D\u52A1\u672A\u542F\u52A8\uFF08\u53CC\u51FB\u300C\u542F\u52A8mythings.cmd\u300D\u5373\u53EF\u542F\u7528\uFF09")})}var En="",dn=!1;function Dd(i){En=i||"",dn=!1}function Nd(i,e,t=null,n=0){let s=i.filter(o=>(o.parentId||null)===t),r="";for(let o of s){let a=e.filter(c=>Li(c,i,o.id)).length,l=En===o.id;r+=`<button type="button" class="spaceNode ${l?"on":""}" data-space="${ee(o.id)}" style="--depth:${n}">
      <span class="spaceIcon">${ee(o.icon||"\u{1F4E6}")}</span>
      <span class="spaceName">${ee(o.name)}</span>
      ${o.hasPhoto?'<span class="spaceTag" title="\u6709\u5B9E\u666F\u56FE">\u{1F4F7}</span>':""}
      <small class="spaceCount">${a}</small>
    </button>`,r+=Nd(i,e,o.id,n+1)}return r}function Ws(i,{editSpace:e=null,defaultParentId:t=null}={}){let{modal:n,getState:s,openModal:r,onMutate:o}=i,l=s().spaces||[],c=e?Ko(l,e.id):new Set,u=l.filter(f=>!c.has(f.id)),h=e?e.parentId||"":t||"",d=e?.icon||(h?"\u{1F5C4}\uFE0F":"\u{1F6CF}\uFE0F");r(e?"\u7F16\u8F91\u7A7A\u95F4":"\u65B0\u5EFA\u7A7A\u95F4",`<form id="spaceForm">
      <label>\u7A7A\u95F4\u540D\u79F0<input name="name" required maxlength="30" placeholder="\u4F8B\u5982 \u5367\u5BA4\u3001\u5E8A\u5934\u67DC\u3001\u7B2C\u4E00\u5C42\u62BD\u5C49" value="${ee(e?.name||"")}"></label>
      <label>\u4E0A\u7EA7\u7A7A\u95F4
        <select name="parentId">
          <option value="">\u{1F3E0} \u6211\u7684\u5BB6\uFF08\u9876\u5C42\u623F\u95F4\uFF09</option>
          ${u.map(f=>`<option value="${ee(f.id)}" ${f.id===h?"selected":""}>${ee(wn(l,f.id))}</option>`).join("")}
        </select>
      </label>
      <fieldset>
        <legend>\u7A7A\u95F4\u56FE\u6807</legend>
        <div class="iconPicker">
          ${qh.map(f=>`<label><input type="radio" name="icon" value="${f}" ${d===f?"checked":""}><span>${f}</span></label>`).join("")}
        </div>
      </fieldset>
      <button class="primary wide" type="submit">${e?"\u4FDD\u5B58\u4FEE\u6539":"\u521B\u5EFA\u7A7A\u95F4"}</button>
    </form>`),n.querySelector("#spaceForm").onsubmit=async f=>{f.preventDefault();let g=new FormData(f.target),x=String(g.get("name")||"").trim(),m=String(g.get("parentId")||"")||null,p=String(g.get("icon")||"\u{1F4E6}");if(x)if(e)await o(M=>({...M,spaces:M.spaces.map(b=>b.id===e.id?{...b,name:x,parentId:m,icon:p}:b)}),"\u7A7A\u95F4\u5DF2\u66F4\u65B0");else{let M=`sp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`;En=M,await o(b=>({...b,spaces:[...b.spaces,{id:M,name:x,icon:p,parentId:m,hasPhoto:!1,pins:[]}]}),`\u5DF2\u521B\u5EFA\u7A7A\u95F4\u300C${x}\u300D`)}}}function Xm(i,e,t,n){let{modal:s,getState:r,openModal:o,onMutate:a}=n,l=r(),c=l.spaces.filter(d=>d.parentId===i.id),u=l.items.filter(d=>Li(d,l.spaces,i.id));o("\u5728\u5B9E\u666F\u56FE\u4E0A\u6DFB\u52A0\u4F4D\u7F6E\u6807\u6CE8",`<form id="pinForm">
      <label>\u6807\u6CE8\u540D\u79F0<input name="label" required maxlength="30" placeholder="\u4F8B\u5982 \u7B2C\u4E00\u5C42\u62BD\u5C49 / \u76F8\u673A"></label>
      <label>\u70B9\u51FB\u540E\u8DF3\u8F6C\u5230\u5B50\u7A7A\u95F4\uFF08\u53EF\u9009\uFF09
        <select name="childSpaceId">
          <option value="">\u4E0D\u5173\u8054\u5B50\u7A7A\u95F4</option>
          ${c.map(d=>`<option value="${ee(d.id)}">${ee(d.icon)} ${ee(d.name)}</option>`).join("")}
        </select>
      </label>
      <label>\u6216\u76F4\u63A5\u6253\u5F00\u7269\u54C1\u95EA\u5361\uFF08\u53EF\u9009\uFF09
        <select name="itemId">
          <option value="0">\u4E0D\u5173\u8054\u5177\u4F53\u7269\u54C1</option>
          ${u.map(d=>`<option value="${d.id}">${ee(d.name)} \xB7 ${ee(d.loc)}</option>`).join("")}
        </select>
      </label>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u6807\u6CE8\u70B9</button>
    </form>`);let h=s.querySelector("#pinForm");h.childSpaceId.onchange=()=>{if(h.childSpaceId.value&&!h.label.value.trim()){let d=c.find(f=>f.id===h.childSpaceId.value);d&&(h.label.value=d.name)}},h.itemId.onchange=()=>{if(Number(h.itemId.value)&&!h.label.value.trim()){let d=u.find(f=>f.id===Number(h.itemId.value));d&&(h.label.value=d.name)}},h.onsubmit=async d=>{d.preventDefault();let f=h.label.value.trim();if(!f)return;let g=h.childSpaceId.value||"",x=Number(h.itemId.value)||0,m={id:`pin-${Date.now().toString(36)}`,x:Number(e.toFixed(4)),y:Number(t.toFixed(4)),label:f,childSpaceId:g,itemId:x};await a(p=>({...p,spaces:p.spaces.map(M=>M.id===i.id?{...M,pins:[...M.pins||[],m]}:M)}),"\u5DF2\u6DFB\u52A0\u5B9E\u666F\u6807\u6CE8\u70B9")}}function Xr(i,e){let{getState:t,cardHtml:n,bindAllCards:s,onAddItemInSpace:r,onOpenItem:o,onMutate:a,toast:l}=e,c=t(),u=c.spaces||[];En&&!u.some(b=>b.id===En)&&(En="");let h=En?u.find(b=>b.id===En):null,d=u.filter(b=>(b.parentId||null)===(h?h.id:null)),f=h?c.items.filter(b=>Li(b,u,h.id)):c.items,g=h?`<div class="spaceCrumb">
        <button type="button" data-space="">\u{1F3E0} \u6211\u7684\u5BB6</button>
        ${(()=>{let b=[],_=h,T=new Map(u.map(C=>[C.id,C])),v=new Set;for(;_&&!v.has(_.id);)v.add(_.id),b.unshift(_),_=_.parentId?T.get(_.parentId):null;return b.map((C,I)=>`<span>\u203A</span><button type="button" class="${I===b.length-1?"current":""}" data-space="${ee(C.id)}">${ee(C.icon)} ${ee(C.name)}</button>`).join("")})()}
      </div>`:'<div class="spaceCrumb"><span class="current">\u{1F3E0} \u6211\u7684\u5BB6 \xB7 \u5168\u90E8\u7A7A\u95F4</span></div>',x=h?.hasPhoto?ns("space-photo",h.id):"",m=h?`<div class="spacePhotoCard">
        <div class="row between wrapRow">
          <h3>\u5B9E\u666F\u7167\u7247\u4E0E\u4F4D\u7F6E\u6807\u6CE8</h3>
          <div class="row wrapRow" style="margin:0">
            <button type="button" class="soft slim" id="uploadSpacePhoto">${h.hasPhoto?"\u66F4\u6362\u5B9E\u666F\u56FE":"\u4E0A\u4F20\u5B9E\u666F\u56FE"}</button>
            ${h.hasPhoto?`<button type="button" class="soft slim ${dn?"on":""}" id="togglePinMode">${dn?"\u9000\u51FA\u6807\u6CE8\u6A21\u5F0F":"\u70B9\u51FB\u56FE\u7247\u6807\u6CE8"}</button>
                  <button type="button" class="soft slim danger" id="removeSpacePhoto">\u79FB\u9664\u7167\u7247</button>`:""}
          </div>
        </div>
        ${h.hasPhoto?`<p class="scanHelp">${dn?"\u{1F4CD} \u6807\u6CE8\u6A21\u5F0F\u5DF2\u5F00\u542F\uFF1A\u76F4\u63A5\u70B9\u51FB\u7167\u7247\u4E0A\u7684\u62BD\u5C49\u3001\u9694\u5C42\u6216\u7269\u54C1\u533A\u57DF\u5373\u53EF\u6DFB\u52A0\u6807\u6CE8\u70B9\u3002":"\u70B9\u51FB\u7167\u7247\u4E0A\u7684\u6807\u6CE8\u70B9\u53EF\u76F4\u63A5\u8FDB\u5165\u5B50\u7A7A\u95F4\u6216\u6253\u5F00\u5BF9\u5E94\u7269\u54C1\u95EA\u5361\u3002"}</p>
              <div class="spaceStage ${dn?"pinning":""}" id="spaceStage">
                <img id="spacePhotoImg" src="${x}" alt="${ee(h.name)} \u5B9E\u666F\u7167\u7247">
                ${(h.pins||[]).map(b=>`<div class="pinMarker" style="left:${b.x*100}%;top:${b.y*100}%">
                      <button type="button" class="pinDot" data-pin-id="${ee(b.id)}" data-pin-space="${ee(b.childSpaceId||"")}" data-pin-item="${b.itemId||0}">
                        <span class="pinPulse"></span>
                        <span class="pinLabel">${ee(b.label)}</span>
                      </button>
                      ${dn?`<button type="button" class="pinDel" data-del-pin="${ee(b.id)}" aria-label="\u5220\u9664\u6807\u6CE8">\xD7</button>`:""}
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
          <button type="button" class="spaceNode ${En?"":"on"}" data-space="" style="--depth:0">
            <span class="spaceIcon">\u{1F3E0}</span>
            <span class="spaceName">\u5168\u90E8\u7A7A\u95F4</span>
            <small class="spaceCount">${c.items.length}</small>
          </button>
          ${Nd(u,c.items)}
        </div>
      </aside>
      <div class="spaceDetailPanel">
        <div class="spaceHeader">
          ${g}
          <div class="row wrapRow" style="margin:0">
            ${h?`<button type="button" class="soft slim" id="addChildSpace">+ \u5B50\u7A7A\u95F4</button>
                   <button type="button" class="soft slim" id="editSpaceBtn">\u7F16\u8F91</button>
                   <button type="button" class="soft slim danger" id="delSpaceBtn">\u5220\u9664</button>
                   <button type="button" class="primary slim" id="addItemHere">${Ut(3)}\u5728\u6B64\u6DFB\u52A0\u7269\u54C1</button>`:`<button type="button" class="primary slim" id="addTopSpace">${Ut(3)}\u65B0\u5EFA\u623F\u95F4</button>`}
          </div>
        </div>

        ${m}

        ${d.length?`<div class="subSpaces">
                <h4>${h?"\u4E0B\u7EA7\u533A\u57DF":"\u623F\u95F4\u5217\u8868"}\uFF08${d.length}\uFF09</h4>
                <div class="subSpaceChips">
                  ${d.map(b=>{let _=c.items.filter(T=>Li(T,u,b.id)).length;return`<button type="button" class="spaceChip" data-space="${ee(b.id)}">
                        <span>${ee(b.icon)}</span>
                        <b>${ee(b.name)}</b>
                        <small>${_} \u4EF6</small>
                      </button>`}).join("")}
                </div>
              </div>`:""}

        <div class="spaceItemsBlock">
          <h4>${h?`\u300C${ee(h.name)}\u300D\u5185\u7684\u7269\u54C1`:"\u5168\u90E8\u7269\u54C1"}\uFF08${f.length}\uFF09</h4>
          ${f.length?`<div class="grid">${f.map(n).join("")}</div>`:'<p class="hint">\u8FD9\u4E2A\u7A7A\u95F4\u8FD8\u6CA1\u6709\u6536\u5F55\u7269\u54C1\uFF0C\u70B9\u4E0A\u65B9\u300C\u5728\u6B64\u6DFB\u52A0\u7269\u54C1\u300D\u5373\u53EF\u5FEB\u901F\u5F55\u5165\u3002</p>'}
        </div>
      </div>
    </div>`,s(),h?.hasPhoto&&!x&&Ni("space-photo",h.id).then(b=>{let _=i.querySelector("#spacePhotoImg");_&&b&&(_.src=b)}),i.querySelectorAll("[data-space]").forEach(b=>{b.onclick=()=>{En=b.dataset.space||"",dn=!1,Xr(i,e)}});let p=i.querySelector("#addRootSpace");p&&(p.onclick=()=>Ws(e,{defaultParentId:null}));let M=i.querySelector("#addTopSpace");if(M&&(M.onclick=()=>Ws(e,{defaultParentId:null})),h){i.querySelector("#addChildSpace").onclick=()=>Ws(e,{defaultParentId:h.id}),i.querySelector("#editSpaceBtn").onclick=()=>Ws(e,{editSpace:h}),i.querySelector("#delSpaceBtn").onclick=async()=>{let v=Ko(u,h.id);confirm(`\u786E\u8BA4\u5220\u9664\u7A7A\u95F4\u300C${h.name}\u300D${v.size>1?`\u53CA\u5176 ${v.size-1} \u4E2A\u5B50\u7A7A\u95F4`:""}\uFF1F\u5176\u4E2D\u7684\u7269\u54C1\u4E0D\u4F1A\u88AB\u5220\u9664\u3002`)&&(En=h.parentId||"",dn=!1,await a(C=>({...C,spaces:C.spaces.filter(I=>!v.has(I.id)),items:C.items.map(I=>v.has(I.spaceId)?{...I,spaceId:""}:I)}),`\u5DF2\u5220\u9664\u7A7A\u95F4\u300C${h.name}\u300D`))},i.querySelector("#addItemHere").onclick=()=>r(h.id,wn(u,h.id)),i.querySelector("#uploadSpacePhoto").onclick=()=>{let v=document.createElement("input");v.type="file",v.accept="image/*",v.onchange=async()=>{if(v.files?.length)try{let C=await createImageBitmap(v.files[0]),I=document.createElement("canvas"),S=Math.min(1,1600/Math.max(C.width,C.height));I.width=Math.max(1,Math.round(C.width*S)),I.height=Math.max(1,Math.round(C.height*S)),I.getContext("2d").drawImage(C,0,0,I.width,I.height),C.close();let w=await es(I,"image/webp",.88);await a(P=>({...P,spaces:P.spaces.map(U=>U.id===h.id?{...U,hasPhoto:!0}:U)}),"\u5DF2\u4E0A\u4F20\u7A7A\u95F4\u5B9E\u666F\u7167\u7247",{spaceMediaChange:{spaceId:h.id,photo:w}})}catch{l("\u65E0\u6CD5\u8BFB\u53D6\u56FE\u7247\uFF0C\u8BF7\u6362\u7528 JPG \u6216 PNG")}},v.click()};let b=i.querySelector("#togglePinMode");b&&(b.onclick=()=>{dn=!dn,Xr(i,e)});let _=i.querySelector("#removeSpacePhoto");_&&(_.onclick=async()=>{dn=!1,await a(v=>({...v,spaces:v.spaces.map(C=>C.id===h.id?{...C,hasPhoto:!1,pins:[]}:C)}),"\u5DF2\u79FB\u9664\u7A7A\u95F4\u7167\u7247",{spaceMediaChange:{spaceId:h.id,photo:null}})});let T=i.querySelector("#spaceStage");T&&(T.onclick=v=>{if(!dn||v.target.closest(".pinMarker"))return;let I=T.querySelector("#spacePhotoImg").getBoundingClientRect();if(!I.width||!I.height)return;let S=Math.max(.03,Math.min(.97,(v.clientX-I.left)/I.width)),w=Math.max(.03,Math.min(.97,(v.clientY-I.top)/I.height));Xm(h,S,w,e)},T.querySelectorAll(".pinDot").forEach(v=>{v.onclick=C=>{if(C.stopPropagation(),dn)return;let I=v.dataset.pinSpace,S=Number(v.dataset.pinItem);I?(En=I,Xr(i,e)):S?o(S):l(`\u4F4D\u7F6E\u6807\u6CE8\uFF1A${v.querySelector(".pinLabel")?.textContent||""}`)}}),T.querySelectorAll("[data-del-pin]").forEach(v=>{v.onclick=async C=>{C.stopPropagation();let I=v.dataset.delPin;await a(S=>({...S,spaces:S.spaces.map(w=>w.id===h.id?{...w,pins:(w.pins||[]).filter(P=>P.id!==I)}:w)}),"\u5DF2\u5220\u9664\u6807\u6CE8\u70B9")}}))}}var _f=0,ou=1,yf=2;var au=1,vf=2,ri=3,zn=0,kt=1,cn=2,Ei=0,ls=1,cu=2,lu=3,uu=4,bf=5,Gi=100,Mf=101,Sf=102,wf=103,Tf=104,Ef=200,Af=201,Cf=202,Rf=203,Pa=204,La=205,If=206,Pf=207,Lf=208,Df=209,Nf=210,Uf=211,Ff=212,Of=213,Bf=214,Za=0,Ja=1,ja=2,us=3,Qa=4,ec=5,tc=6,nc=7,ic=0,kf=1,zf=2,Ai=0,Hf=1,Vf=2,Gf=3,Wf=4,$f=5,Xf=6,qf=7,Kl="attached",Yf="detached",hu=300,vs=301,bs=302,sc=303,rc=304,Io=306,Wi=1e3,Jn=1001,or=1002,Ot=1003,oc=1004;var Ms=1005;var Jt=1006,vr=1007;var Gn=1008;var Wn=1009,du=1010,fu=1011,br=1012,ac=1013,Xi=1014,Rn=1015,Mr=1016,cc=1017,lc=1018,Sr=1020,pu=35902,mu=35899,gu=1021,xu=1022,gn=1023,ar=1026,wr=1027,uc=1028,hc=1029,_u=1030,dc=1031;var fc=1033,Po=33776,Lo=33777,Do=33778,No=33779,pc=35840,mc=35841,gc=35842,xc=35843,_c=36196,yc=37492,vc=37496,bc=37808,Mc=37809,Sc=37810,wc=37811,Tc=37812,Ec=37813,Ac=37814,Cc=37815,Rc=37816,Ic=37817,Pc=37818,Lc=37819,Dc=37820,Nc=37821,Uc=36492,Fc=36494,Oc=36495,Bc=36283,kc=36284,zc=36285,Hc=36286;var hs=2300,ds=2301,Ia=2302,Zl=2400,Jl=2401,jl=2402,Kf=2500;var yu=0,Uo=1,Tr=2,Zf=3200,Jf=3201;var Vc=0,jf=1,Ci="",At="srgb",Bt="srgb-linear",io="linear",ot="srgb";var cs=7680;var Ql=519,Qf=512,ep=513,tp=514,vu=515,np=516,ip=517,sp=518,rp=519,Da=35044;var bu="300 es",Bn=2e3,so=2001;var vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ud=1234567,to=Math.PI/180,fs=180/Math.PI;function kn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Mu(i,e){return(i%e+e)%e}function qm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ym(i,e,t){return i!==e?(t-i)/(e-i):0}function no(i,e,t){return(1-t)*i+t*e}function Km(i,e,t,n){return no(i,e,1-Math.exp(-t*n))}function Zm(i,e=1){return e-Math.abs(Mu(i,e*2)-e)}function Jm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function eg(i,e){return i+Math.random()*(e-i)}function tg(i){return i*(.5-Math.random())}function ng(i){i!==void 0&&(Ud=i);let e=Ud+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ig(i){return i*to}function sg(i){return i*fs}function rg(i){return(i&i-1)===0&&i!==0}function og(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ag(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function On(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Su={DEG2RAD:to,RAD2DEG:fs,generateUUID:kn,clamp:Ze,euclideanModulo:Mu,mapLinear:qm,inverseLerp:Ym,lerp:no,damp:Km,pingpong:Zm,smoothstep:Jm,smootherstep:jm,randInt:Qm,randFloat:eg,randFloatSpread:tg,seededRandom:ng,degToRad:ig,radToDeg:sg,isPowerOfTwo:rg,ceilPowerOfTwo:og,floorPowerOfTwo:ag,setQuaternionFromProperEuler:cg,normalize:rt,denormalize:On},Ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let m=1-a,p=l*d+c*f+u*g+h*x,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let T=Math.sqrt(b),v=Math.atan2(T,p*M);m=Math.sin(m*v)/T,a=Math.sin(a*v)/T}let _=a*M;if(l=l*m+d*_,c=c*m+f*_,u=u*m+g*_,h=h*m+x*_,m===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ml.copy(this).projectOnVector(e),this.sub(Ml)}reflect(e){return this.sub(Ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ml=new L,Fd=new jt,We=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],b=s[4],_=s[7],T=s[2],v=s[5],C=s[8];return r[0]=o*x+a*M+l*T,r[3]=o*m+a*b+l*v,r[6]=o*p+a*_+l*C,r[1]=c*x+u*M+h*T,r[4]=c*m+u*b+h*v,r[7]=c*p+u*_+h*C,r[2]=d*x+f*M+g*T,r[5]=d*m+f*b+g*v,r[8]=d*p+f*_+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Sl.makeScale(e,t)),this}rotate(e){return this.premultiply(Sl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sl=new We;function wu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function op(){let i=cr("canvas");return i.style.display="block",i}var Od={};function lr(i){i in Od||(Od[i]=!0,console.warn(i))}function ap(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bd=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lg(){let i={enabled:!0,workingColorSpace:Bt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ot&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bt]:{primaries:e,whitePoint:n,transfer:io,toXYZ:Bd,fromXYZ:kd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Bd,fromXYZ:kd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),i}var Qe=lg();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,Na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$s===void 0&&($s=cr("canvas")),$s.width=e.width,$s.height=e.height;let s=$s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ug=0,ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wl(s[o].image)):r.push(wl(s[o]))}else r=wl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hg=0,Tl=new L,Nt=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=Jt,o=Gn,a=gn,l=Wn,c=i.DEFAULT_ANISOTROPY,u=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=kn(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=hu;Nt.DEFAULT_ANISOTROPY=1;var nt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(f+1)/2,T=(p+1)/2,v=(u+d)/4,C=(h+x)/4,I=(g+m)/4;return b>_&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=v/n,r=C/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=v/s,r=I/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=I/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-x)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Nt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Ua{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ro=class extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qr),aa.subVectors(this.max,qr),Xs.subVectors(e.a,qr),qs.subVectors(e.b,qr),Ys.subVectors(e.c,qr),Fi.subVectors(qs,Xs),Oi.subVectors(Ys,qs),ss.subVectors(Xs,Ys);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-ss.z,ss.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,ss.z,0,-ss.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-ss.y,ss.x,0];return!El(t,Xs,qs,Ys,aa)||(t=[1,0,0,0,1,0,0,0,1],!El(t,Xs,qs,Ys,aa))?!1:(ca.crossVectors(Fi,Oi),t=[ca.x,ca.y,ca.z],El(t,Xs,qs,Ys,aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new L,new L,new L,new L,new L,new L,new L,new L],Nn=new L,oa=new Xt,Xs=new L,qs=new L,Ys=new L,Fi=new L,Oi=new L,ss=new L,qr=new L,aa=new L,ca=new L,rs=new L;function El(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rs.fromArray(i,r);let a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=e.dot(rs),c=t.dot(rs),u=n.dot(rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var dg=new Xt,Yr=new L,Al=new L,rn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(Al)),this.expandByPoint(Yr.copy(e.center).sub(Al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pi=new L,Cl=new L,la=new L,Bi=new L,Rl=new L,ua=new L,Il=new L,ps=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cl.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(Cl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(la),a=Bi.dot(this.direction),l=-Bi.dot(la),c=Bi.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Cl).addScaledVector(la,d),f}intersectSphere(e,t){pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,s,r){Rl.subVectors(t,e),ua.subVectors(n,e),Il.crossVectors(Rl,ua);let o=this.direction.dot(Il),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,e);let l=a*this.direction.dot(ua.crossVectors(Bi,ua));if(l<0)return null;let c=a*this.direction.dot(Rl.cross(Bi));if(c<0||l+c>o)return null;let u=-a*Bi.dot(Il);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fg,e,pg)}lookAt(e,t,n){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),ki.crossVectors(n,fn),ki.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),ki.crossVectors(n,fn)),ki.normalize(),ha.crossVectors(fn,ki),s[0]=ki.x,s[4]=ha.x,s[8]=fn.x,s[1]=ki.y,s[5]=ha.y,s[9]=fn.y,s[2]=ki.z,s[6]=ha.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],b=n[7],_=n[11],T=n[15],v=s[0],C=s[4],I=s[8],S=s[12],w=s[1],P=s[5],U=s[9],B=s[13],$=s[2],Y=s[6],X=s[10],ie=s[14],G=s[3],q=s[7],te=s[11],ue=s[15];return r[0]=o*v+a*w+l*$+c*G,r[4]=o*C+a*P+l*Y+c*q,r[8]=o*I+a*U+l*X+c*te,r[12]=o*S+a*B+l*ie+c*ue,r[1]=u*v+h*w+d*$+f*G,r[5]=u*C+h*P+d*Y+f*q,r[9]=u*I+h*U+d*X+f*te,r[13]=u*S+h*B+d*ie+f*ue,r[2]=g*v+x*w+m*$+p*G,r[6]=g*C+x*P+m*Y+p*q,r[10]=g*I+x*U+m*X+p*te,r[14]=g*S+x*B+m*ie+p*ue,r[3]=M*v+b*w+_*$+T*G,r[7]=M*C+b*P+_*Y+T*q,r[11]=M*I+b*U+_*X+T*te,r[15]=M*S+b*B+_*ie+T*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+m*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=h*m*c-x*d*c+x*l*f-a*m*f-h*l*p+a*d*p,b=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,_=u*x*c-g*h*c+g*a*f-o*x*f-u*a*p+o*h*p,T=g*h*l-u*x*l-g*a*d+o*x*d+u*a*m-o*h*m,v=t*M+n*b+s*_+r*T;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/v;return e[0]=M*C,e[1]=(x*d*r-h*m*r-x*s*f+n*m*f+h*s*p-n*d*p)*C,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*C,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*C,e[4]=b*C,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*C,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*C,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*C,e[8]=_*C,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*p-t*h*p)*C,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*C,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*C,e[12]=T*C,e[13]=(u*x*s-g*h*s+g*n*d-t*x*d-u*n*m+t*h*m)*C,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*C,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,x=o*u,m=o*h,p=a*h,M=l*c,b=l*u,_=l*h,T=n.x,v=n.y,C=n.z;return s[0]=(1-(x+p))*T,s[1]=(f+_)*T,s[2]=(g-b)*T,s[3]=0,s[4]=(f-_)*v,s[5]=(1-(d+p))*v,s[6]=(m+M)*v,s[7]=0,s[8]=(g+b)*C,s[9]=(m-M)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Un.copy(this);let c=1/r,u=1/o,h=1/a;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=h,Un.elements[9]*=h,Un.elements[10]*=h,t.setFromRotationMatrix(Un),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Bn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Bn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===so)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Bn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Bn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===so)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ks=new L,Un=new Xe,fg=new L(0,0,0),pg=new L(1,1,1),ki=new L,ha=new L,fn=new L,zd=new Xe,Hd=new jt,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mg=0,Vd=new L,Zs=new jt,mi=new Xe,da=new L,Kr=new L,gg=new L,xg=new jt,Gd=new L(1,0,0),Wd=new L(0,1,0),$d=new L(0,0,1),Xd={type:"added"},_g={type:"removed"},Js={type:"childadded",child:null},Pl={type:"childremoved",child:null},gt=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Cn,n=new jt,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new We}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Gd,e)}rotateY(e){return this.rotateOnAxis(Wd,e)}rotateZ(e){return this.rotateOnAxis($d,e)}translateOnAxis(e,t){return Vd.copy(e).applyQuaternion(this.quaternion),this.position.add(Vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gd,e)}translateY(e){return this.translateOnAxis(Wd,e)}translateZ(e){return this.translateOnAxis($d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?da.copy(e):da.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Kr,da,this.up):mi.lookAt(da,Kr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(mi),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xd),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_g),Pl.child=e,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xd),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,gg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,xg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};gt.DEFAULT_UP=new L(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new L,gi=new L,Ll=new L,xi=new L,js=new L,Qs=new L,qd=new L,Dl=new L,Nl=new L,Ul=new L,Fl=new nt,Ol=new nt,Bl=new nt,Vi=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),gi.subVectors(n,t),Ll.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(gi),l=Fn.dot(Ll),c=gi.dot(gi),u=gi.dot(Ll),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Fl.setScalar(0),Ol.setScalar(0),Bl.setScalar(0),Fl.fromBufferAttribute(e,t),Ol.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fl,r.x),o.addScaledVector(Ol,r.y),o.addScaledVector(Bl,r.z),o}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),gi.subVectors(e,t),Fn.cross(gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Fn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,n),Qs.subVectors(r,n),Dl.subVectors(e,n);let l=js.dot(Dl),c=Qs.dot(Dl);if(l<=0&&c<=0)return t.copy(n);Nl.subVectors(e,s);let u=js.dot(Nl),h=Qs.dot(Nl);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(js,o);Ul.subVectors(e,r);let f=js.dot(Ul),g=Qs.dot(Ul);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Qs,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return qd.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(qd,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(js,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},fa={h:0,s:0,l:0};function kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=Mu(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=kl(o,r,e+1/3),this.g=kl(o,r,e),this.b=kl(o,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=cp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return Qe.workingToColorSpace(Wt.copy(this),e),Math.round(Ze(Wt.r*255,0,255))*65536+Math.round(Ze(Wt.g*255,0,255))*256+Math.round(Ze(Wt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,s=Wt.g,r=Wt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=At){Qe.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,s=Wt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(fa);let n=no(zi.h,fa.h,t),s=no(zi.s,fa.s,t),r=no(zi.l,fa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Be;Be.NAMES=cp;var yg=0,Qt=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=ls,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=La,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pa&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==Gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hn=class extends Qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wt=new L,pa=new Ke,vg=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Da,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Da&&(e.usage=this.usage),e}};var ao=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var co=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},bg=0,An=new Xe,zl=new gt,er=new L,pn=new Xt,Zr=new Xt,Lt=new L,en=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wu(e)?co:ao)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(Lt.addVectors(pn.min,Zr.min),pn.expandByPoint(Lt),Lt.addVectors(pn.max,Zr.max),pn.expandByPoint(Lt)):(pn.expandByPoint(Zr.min),pn.expandByPoint(Zr.max))}pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Lt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Lt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Lt.fromBufferAttribute(a,c),l&&(er.fromBufferAttribute(e,c),Lt.add(er)),s=Math.max(s,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new L,l[I]=new L;let c=new L,u=new L,h=new L,d=new Ke,f=new Ke,g=new Ke,x=new L,m=new L;function p(I,S,w){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,w),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(P),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(P),a[I].add(x),a[S].add(x),a[w].add(x),l[I].add(m),l[S].add(m),l[w].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,S=M.length;I<S;++I){let w=M[I],P=w.start,U=w.count;for(let B=P,$=P+U;B<$;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let b=new L,_=new L,T=new L,v=new L;function C(I){T.fromBufferAttribute(s,I),v.copy(T);let S=a[I];b.copy(S),b.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(v,S);let P=_.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,P)}for(let I=0,S=M.length;I<S;++I){let w=M[I],P=w.start,U=w.count;for(let B=P,$=P+U;B<$;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Tt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yd=new Xe,os=new ps,ma=new rn,Kd=new L,ga=new L,xa=new L,_a=new L,Hl=new L,ya=new L,Zd=new L,va=new L,ut=class extends gt{constructor(e=new en,t=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Hl.fromBufferAttribute(h,e),o?ya.addScaledVector(Hl,u):ya.addScaledVector(Hl.sub(t),u))}t.add(ya)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),os.copy(e.ray).recast(e.near),!(ma.containsPoint(os.origin)===!1&&(os.intersectSphere(ma,Kd)===null||os.origin.distanceToSquared(Kd)>(e.far-e.near)**2))&&(Yd.copy(r).invert(),os.copy(e.ray).applyMatrix4(Yd),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,T=b;_<T;_+=3){let v=a.getX(_),C=a.getX(_+1),I=a.getX(_+2);s=ba(this,p,e,n,c,u,h,v,C,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);s=ba(this,o,e,n,c,u,h,M,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,T=b;_<T;_+=3){let v=_,C=_+1,I=_+2;s=ba(this,p,e,n,c,u,h,v,C,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,b=m+1,_=m+2;s=ba(this,o,e,n,c,u,h,M,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Mg(i,e,t,n,s,r,o,a){let l;if(e.side===kt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===zn,a),l===null)return null;va.copy(a),va.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(va);return c<t.near||c>t.far?null:{distance:c,point:va.clone(),object:i}}function ba(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ga),i.getVertexPosition(l,xa),i.getVertexPosition(c,_a);let u=Mg(i,e,t,n,ga,xa,_a,Zd);if(u){let h=new L;Vi.getBarycoord(Zd,ga,xa,_a,h),s&&(u.uv=Vi.getInterpolatedAttribute(s,a,l,c,h,new Ke)),r&&(u.uv1=Vi.getInterpolatedAttribute(r,a,l,c,h,new Ke)),o&&(u.normal=Vi.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Vi.getNormal(ga,xa,_a,d.normal),u.face=d,u.barycoord=h}return u}var ei=class i extends en{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(h,2));function g(x,m,p,M,b,_,T,v,C,I,S){let w=_/C,P=T/I,U=_/2,B=T/2,$=v/2,Y=C+1,X=I+1,ie=0,G=0,q=new L;for(let te=0;te<X;te++){let ue=te*P-B;for(let Te=0;Te<Y;Te++){let ke=Te*w-U;q[x]=ke*M,q[m]=ue*b,q[p]=$,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[p]=v>0?1:-1,u.push(q.x,q.y,q.z),h.push(Te/C),h.push(1-te/I),ie+=1}}for(let te=0;te<I;te++)for(let ue=0;ue<C;ue++){let Te=d+ue+Y*te,ke=d+ue+Y*(te+1),Ge=d+(ue+1)+Y*(te+1),Pe=d+(ue+1)+Y*te;l.push(Te,ke,Pe),l.push(ke,Ge,Pe),G+=6}a.addGroup(f,G,S),f+=G,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=Ss(i[t]);for(let s in n)e[s]=n[s]}return e}function Sg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var lp={clone:Ss,merge:qt},wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends Qt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wg,this.fragmentShader=Tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=Sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},lo=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new L,Jd=new Ke,jd=new Ke,Dt=class extends lo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Jd,jd),t.subVectors(jd,Jd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(to*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tr=-90,nr=1,Oa=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(tr,nr,e,t);s.layers=this.layers,this.add(s);let r=new Dt(tr,nr,e,t);r.layers=this.layers,this.add(r);let o=new Dt(tr,nr,e,t);o.layers=this.layers,this.add(o);let a=new Dt(tr,nr,e,t);a.layers=this.layers,this.add(a);let l=new Dt(tr,nr,e,t);l.layers=this.layers,this.add(l);let c=new Dt(tr,nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},uo=class extends Nt{constructor(e=[],t=vs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ba=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new uo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ei(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:Ei});r.uniforms.tEquirect.value=t;let o=new ut(s,r),a=t.minFilter;return t.minFilter===Gn&&(t.minFilter=Jt),new Oa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},$t=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Eg={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Eg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ms=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Da,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zt=new L,fr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Qd=new L,ef=new nt,tf=new nt,Ag=new L,nf=new Xe,Ma=new L,Vl=new rn,sf=new Xe,Gl=new ps,ho=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kl,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ma),this.boundingBox.expandByPoint(Ma)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ma),this.boundingSphere.expandByPoint(Ma)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vl.copy(this.boundingSphere),Vl.applyMatrix4(s),e.ray.intersectsSphere(Vl)!==!1&&(sf.copy(s).invert(),Gl.copy(e.ray).applyMatrix4(sf),!(this.boundingBox!==null&&Gl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ef.fromBufferAttribute(s.attributes.skinIndex,e),tf.fromBufferAttribute(s.attributes.skinWeight,e),Qd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=tf.getComponent(r);if(o!==0){let a=ef.getComponent(r);nf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Ag.copy(Qd).applyMatrix4(nf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},pr=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},fo=class extends Nt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ot,u=Ot,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rf=new Xe,Cg=new Xe,po=class i{constructor(e=[],t=[]){this.uuid=kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Cg;rf.multiplyMatrices(a,t[r]),rf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fo(t,e,e,gn,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new pr),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},$i=class extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new Xe,of=new Xe,Sa=[],af=new Xt,Rg=new Xe,Jr=new ut,jr=new rn,gs=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),af.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),jr.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),e.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),of.multiplyMatrices(n,ir),Jr.matrixWorld=of,Jr.raycast(e,Sa);for(let o=0,a=Sa.length;o<a;o++){let l=Sa[o];l.instanceId=r,l.object=this,t.push(l)}Sa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fo(new Float32Array(s*this.count),s,this.count,uc,Rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wl=new L,Ig=new L,Pg=new We,Zn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wl.subVectors(n,t).cross(Ig.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pg.getNormalMatrix(e),s=this.coplanarPoint(Wl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new rn,Lg=new Ke(.5,.5),wa=new L,mr=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],b=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,f-u,p-g,T-M).normalize(),s[1].setComponents(c+o,f+u,p+g,T+M).normalize(),s[2].setComponents(c+a,f+h,p+x,T+b).normalize(),s[3].setComponents(c-a,f-h,p-x,T-b).normalize(),n)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,f-d,p-m,T-_).normalize();else if(s[4].setComponents(c-l,f-d,p-m,T-_).normalize(),t===Bn)s[5].setComponents(c+l,f+d,p+m,T+_).normalize();else if(t===so)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);let t=Lg.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wa.x=s.normal.x>0?e.max.x:e.min.x,wa.y=s.normal.y>0?e.max.y:e.min.y,wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var gr=class extends Qt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ka=new L,za=new L,cf=new Xe,Qr=new ps,Ta=new rn,$l=new L,lf=new L,xs=class extends gt{constructor(e=new en,t=new gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ka.fromBufferAttribute(t,s-1),za.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ka.distanceTo(za);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,e.ray.intersectsSphere(Ta)===!1)return;cf.copy(s).invert(),Qr.copy(e.ray).applyMatrix4(cf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=u.getX(x),M=u.getX(x+1),b=Ea(this,e,Qr,l,p,M,x);b&&t.push(b)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),p=Ea(this,e,Qr,l,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=Ea(this,e,Qr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Ea(this,e,Qr,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ea(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ka.fromBufferAttribute(a,s),za.fromBufferAttribute(a,r),t.distanceSqToSegment(ka,za,$l,lf)>n)return;$l.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($l);if(!(c<e.near||c>e.far))return{distance:c,point:lf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var uf=new L,hf=new L,mo=class extends xs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uf.fromBufferAttribute(t,s),hf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uf.distanceTo(hf);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},go=class extends xs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xr=class extends Qt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},df=new Xe,eu=new ps,Aa=new rn,Ca=new L,xo=class extends gt{constructor(e=new en,t=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,e.ray.intersectsSphere(Aa)===!1)return;df.copy(s).invert(),eu.copy(e.ray).applyMatrix4(df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Ca.fromBufferAttribute(h,m),ff(Ca,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Ca.fromBufferAttribute(h,g),ff(Ca,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ff(i,e,t,n,s,r,o){let a=eu.distanceSqToPoint(i);if(a<t){let l=new L;eu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var _o=class extends Nt{constructor(e,t,n=Xi,s,r,o,a=Ot,l=Ot,c,u=ar,h=1){if(u!==ar&&u!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yo=class extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var vo=class i extends en{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(f,2));function M(){let _=new L,T=new L,v=0,C=(t-e)/n;for(let I=0;I<=r;I++){let S=[],w=I/r,P=w*(t-e)+e;for(let U=0;U<=s;U++){let B=U/s,$=B*l+a,Y=Math.sin($),X=Math.cos($);T.x=P*Y,T.y=-w*n+m,T.z=P*X,h.push(T.x,T.y,T.z),_.set(Y,C,X).normalize(),d.push(_.x,_.y,_.z),f.push(B,1-w),S.push(g++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let w=x[S][I],P=x[S+1][I],U=x[S+1][I+1],B=x[S][I+1];(e>0||S!==0)&&(u.push(w,P,B),v+=3),(t>0||S!==r-1)&&(u.push(P,U,B),v+=3)}c.addGroup(p,v,0),p+=v}function b(_){let T=g,v=new Ke,C=new L,I=0,S=_===!0?e:t,w=_===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let $=U/s*l+a,Y=Math.cos($),X=Math.sin($);C.x=S*X,C.y=m*w,C.z=S*Y,h.push(C.x,C.y,C.z),d.push(0,w,0),v.x=Y*.5+.5,v.y=X*.5*w+.5,f.push(v.x,v.y),g++}for(let U=0;U<s;U++){let B=T+U,$=P+U;_===!0?u.push($,$+1,B):u.push($+1,$,B),I+=3}c.addGroup(p,I,_===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var bo=class i extends en{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let M=p*d-o;for(let b=0;b<c;b++){let _=b*h-r;g.push(_,-M,0),x.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let b=M+c*p,_=M+c*(p+1),T=M+1+c*(p+1),v=M+1+c*p;f.push(b,_,v),f.push(_,T,v)}this.setIndex(f),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Mo=class i extends en{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new L,h=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var mn=class extends Qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},on=class extends mn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var So=class extends Qt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ha=class extends Qt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Va=class extends Qt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ra(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Dg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ng(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function pf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function up(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ga=class extends bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jl:r=e,a=2*t-n;break;case jl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jl:o=e,l=2*n-t;break;case jl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+M*o[c+T]+b*o[l+T]+_*o[h+T];return r}},Wa=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},$a=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},an=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ga(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hs:t=this.InterpolantFactoryMethodDiscrete;break;case ds:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return ds;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Dg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ia,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=ds;var Mi=class extends an{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=hs;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};wo.prototype.ValueTypeName="color";var ti=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};ti.prototype.ValueTypeName="number";var Xa=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)jt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ni=class extends an{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}};ni.prototype.ValueTypeName="quaternion";ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends an{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=hs;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};ii.prototype.ValueTypeName="vector";var To=class{constructor(e="",t=-1,n=[],s=Kf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Fg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(an.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Ng(l);l=pf(l,1,u),c=pf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ti(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,x){if(f.length!==0){let m=[],p=[];up(f,m,p,g),m.length!==0&&x.push(new h(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let M=0;M!==d[g].morphTargets.length;++M){let b=d[g];m.push(b.time),p.push(b.morphTarget===x?1:0)}s.push(new ti(".morphTargetInfluence["+x+"]",m,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(ii,f+".position",d,"pos",s),n(ni,f+".quaternion",d,"rot",s),n(ii,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ug(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ti;case"vector":case"vector2":case"vector3":case"vector4":return ii;case"color":return wo;case"quaternion":return ni;case"bool":case"boolean":return Mi;case"string":return Si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Fg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ug(i.type);if(i.times===void 0){let t=[],n=[];up(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var jn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},qa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hp=new qa,si=class{constructor(e){this.manager=e!==void 0?e:hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};si.DEFAULT_MATERIAL_NAME="__DEFAULT";var _i={},tu=class extends Error{constructor(e,t){super(e),this.response=t}},_r=class extends si{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=jn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(_i[e]!==void 0){_i[e].push({onLoad:t,onProgress:n,onError:s});return}_i[e]=[],_i[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=_i[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){M();function M(){h.read().then(({done:b,value:_})=>{if(b)p.close();else{x+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let v=0,C=u.length;v<C;v++){let I=u[v];I.onProgress&&I.onProgress(T)}p.enqueue(_),M()}},b=>{p.error(b)})}}});return new Response(m)}else throw new tu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{jn.add(`file:${e}`,c);let u=_i[e];delete _i[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=_i[e];if(u===void 0)throw this.manager.itemError(e),c;delete _i[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sr=new WeakMap,Ya=class extends si{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=jn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=sr.get(o);h===void 0&&(h=[],sr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=cr("img");function l(){u(),t&&t(this);let h=sr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}sr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),jn.remove(`image:${e}`);let d=sr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),jn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Eo=class extends si{constructor(e){super(e)}load(e,t,n,s){let r=new Nt,o=new Ya(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},yr=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Xl=new Xe,mf=new L,gf=new L,Ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(mf),gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gf),t.updateMatrixWorld(),Xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nu=class extends Ao{constructor(){super(new Dt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Co=class extends yr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new nu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},xf=new Xe,eo=new L,ql=new L,iu=class extends Ao{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ke(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),eo.setFromMatrixPosition(e.matrixWorld),n.position.copy(eo),ql.copy(n.position),ql.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ql),n.updateMatrixWorld(),s.makeTranslation(-eo.x,-eo.y,-eo.z),xf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xf,n.coordinateSystem,n.reversedDepth)}},_s=class extends yr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new iu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wi=class extends lo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},su=class extends Ao{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new su}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ti=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Yl=new WeakMap,Ro=class extends si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=jn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Yl.has(o)===!0)s&&s(Yl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return jn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Yl.set(l,c),jn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});jn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ka=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Eu="\\[\\]\\.:\\/",Og=new RegExp("["+Eu+"]","g"),Au="[^"+Eu+"]",Bg="[^"+Eu.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",Au),zg=/(WCOD+)?/.source.replace("WCOD",Bg),Hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),Vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),Gg=new RegExp("^"+kg+zg+Hg+Vg+"$"),Wg=["material","materials","bones","map"],ru=class{constructor(e,t,n){let s=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Og,"")}static parseTrackName(e){let t=Gg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=ru;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ab=new Float32Array(1);function Cu(i,e,t,n){let s=$g(n);switch(t){case gu:return i*e;case uc:return i*e/s.components*s.byteLength;case hc:return i*e/s.components*s.byteLength;case _u:return i*e*2/s.components*s.byteLength;case dc:return i*e*2/s.components*s.byteLength;case xu:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case fc:return i*e*4/s.components*s.byteLength;case Po:case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Do:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:case xc:return Math.max(i,16)*Math.max(e,8)/4;case pc:case gc:return Math.max(i,8)*Math.max(e,8)/2;case _c:case yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uc:case Fc:case Oc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $g(i){switch(i){case Wn:case du:return{byteLength:1,components:1};case br:case fu:case Mr:return{byteLength:2,components:1};case cc:case lc:return{byteLength:2,components:4};case Xi:case ac:case Rn:return{byteLength:4,components:1};case pu:case mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Up(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qg(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kg=`#ifdef USE_ALPHAHASH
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
#endif`,Zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e0=`#ifdef USE_AOMAP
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
#endif`,t0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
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
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a0=`#ifdef USE_IRIDESCENCE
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
#endif`,c0=`#ifdef USE_BUMPMAP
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,x0=`#define PI 3.141592653589793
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
} // validated`,_0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w0="gl_FragColor = linearToOutputTexel( gl_FragColor );",T0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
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
}`,F0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,H0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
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
#endif`,X0=`struct PhysicalMaterial {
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
}`,q0=`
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ix=`#if defined( USE_POINTS_UV )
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
#endif`,sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ax=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`#ifdef USE_MORPHTARGETS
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
#endif`,ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gx=`#ifdef USE_NORMALMAP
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
#endif`,xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_x=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ex=`#ifdef DITHERING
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
#endif`,Cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lx=`float getShadowMask() {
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
}`,Dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,Yx=`uniform sampler2D t2D;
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jx=`varying vec3 vWorldDirection;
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
}`,Qx=`#include <common>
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
}`,e_=`#if DEPTH_PACKING == 3200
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
}`,t_=`#define DISTANCE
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
}`,n_=`#define DISTANCE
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`uniform float scale;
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
}`,o_=`uniform vec3 diffuse;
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
}`,a_=`#include <common>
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
}`,c_=`uniform vec3 diffuse;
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
}`,l_=`#define LAMBERT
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
}`,u_=`#define LAMBERT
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
}`,h_=`#define MATCAP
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
}`,d_=`#define MATCAP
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
}`,f_=`#define NORMAL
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
}`,p_=`#define NORMAL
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
}`,m_=`#define PHONG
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
}`,g_=`#define PHONG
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
}`,x_=`#define STANDARD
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
}`,__=`#define STANDARD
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
}`,y_=`#define TOON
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
}`,v_=`#define TOON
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
}`,b_=`uniform float size;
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
}`,M_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,w_=`uniform vec3 color;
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
}`,T_=`uniform float rotation;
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
}`,E_=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Yg,alphahash_pars_fragment:Kg,alphamap_fragment:Zg,alphamap_pars_fragment:Jg,alphatest_fragment:jg,alphatest_pars_fragment:Qg,aomap_fragment:e0,aomap_pars_fragment:t0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:o0,iridescence_fragment:a0,bumpmap_pars_fragment:c0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:d0,color_fragment:f0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:x0,cube_uv_reflection_fragment:_0,defaultnormal_vertex:y0,displacementmap_pars_vertex:v0,displacementmap_vertex:b0,emissivemap_fragment:M0,emissivemap_pars_fragment:S0,colorspace_fragment:w0,colorspace_pars_fragment:T0,envmap_fragment:E0,envmap_common_pars_fragment:A0,envmap_pars_fragment:C0,envmap_pars_vertex:R0,envmap_physical_pars_fragment:z0,envmap_vertex:I0,fog_vertex:P0,fog_pars_vertex:L0,fog_fragment:D0,fog_pars_fragment:N0,gradientmap_pars_fragment:U0,lightmap_pars_fragment:F0,lights_lambert_fragment:O0,lights_lambert_pars_fragment:B0,lights_pars_begin:k0,lights_toon_fragment:H0,lights_toon_pars_fragment:V0,lights_phong_fragment:G0,lights_phong_pars_fragment:W0,lights_physical_fragment:$0,lights_physical_pars_fragment:X0,lights_fragment_begin:q0,lights_fragment_maps:Y0,lights_fragment_end:K0,logdepthbuf_fragment:Z0,logdepthbuf_pars_fragment:J0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:Q0,map_fragment:ex,map_pars_fragment:tx,map_particle_fragment:nx,map_particle_pars_fragment:ix,metalnessmap_fragment:sx,metalnessmap_pars_fragment:rx,morphinstance_vertex:ox,morphcolor_vertex:ax,morphnormal_vertex:cx,morphtarget_pars_vertex:lx,morphtarget_vertex:ux,normal_fragment_begin:hx,normal_fragment_maps:dx,normal_pars_fragment:fx,normal_pars_vertex:px,normal_vertex:mx,normalmap_pars_fragment:gx,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:_x,clearcoat_pars_fragment:yx,iridescence_pars_fragment:vx,opaque_fragment:bx,packing:Mx,premultiplied_alpha_fragment:Sx,project_vertex:wx,dithering_fragment:Tx,dithering_pars_fragment:Ex,roughnessmap_fragment:Ax,roughnessmap_pars_fragment:Cx,shadowmap_pars_fragment:Rx,shadowmap_pars_vertex:Ix,shadowmap_vertex:Px,shadowmask_pars_fragment:Lx,skinbase_vertex:Dx,skinning_pars_vertex:Nx,skinning_vertex:Ux,skinnormal_vertex:Fx,specularmap_fragment:Ox,specularmap_pars_fragment:Bx,tonemapping_fragment:kx,tonemapping_pars_fragment:zx,transmission_fragment:Hx,transmission_pars_fragment:Vx,uv_pars_fragment:Gx,uv_pars_vertex:Wx,uv_vertex:$x,worldpos_vertex:Xx,background_vert:qx,background_frag:Yx,backgroundCube_vert:Kx,backgroundCube_frag:Zx,cube_vert:Jx,cube_frag:jx,depth_vert:Qx,depth_frag:e_,distanceRGBA_vert:t_,distanceRGBA_frag:n_,equirect_vert:i_,equirect_frag:s_,linedashed_vert:r_,linedashed_frag:o_,meshbasic_vert:a_,meshbasic_frag:c_,meshlambert_vert:l_,meshlambert_frag:u_,meshmatcap_vert:h_,meshmatcap_frag:d_,meshnormal_vert:f_,meshnormal_frag:p_,meshphong_vert:m_,meshphong_frag:g_,meshphysical_vert:x_,meshphysical_frag:__,meshtoon_vert:y_,meshtoon_frag:v_,points_vert:b_,points_frag:M_,shadow_vert:S_,shadow_frag:w_,sprite_vert:T_,sprite_frag:E_},de={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},oi={basic:{uniforms:qt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:qt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:qt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:qt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:qt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:qt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:qt([de.points,de.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:qt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:qt([de.common,de.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:qt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:qt([de.sprite,de.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:qt([de.common,de.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:qt([de.lights,de.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};oi.physical={uniforms:qt([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Gc={r:0,b:0,g:0},ws=new Cn,A_=new Xe;function C_(i,e,t,n,s,r,o){let a=new Be(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function x(b){let _=!1,T=g(b);T===null?p(a,l):T&&T.isColor&&(p(T,1),_=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===Io)?(u===void 0&&(u=new ut(new ei(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:Ss(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(v,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ws.copy(_.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(A_.makeRotationFromEuler(ws)),u.material.toneMapped=Qe.getTransfer(T.colorSpace)!==ot,(h!==T||d!==T.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ut(new bo(2,2),new Vn({name:"BackgroundMaterial",uniforms:Ss(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(T.colorSpace)!==ot,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,_){b.getRGB(Gc,Tu(i)),n.buffers.color.setClear(Gc.r,Gc.g,Gc.b,_,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:m,dispose:M}}function R_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(w,P,U,B,$){let Y=!1,X=h(B,U,P);r!==X&&(r=X,c(r.object)),Y=f(w,B,U,$),Y&&g(w,B,U,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,_(w,P,U,B),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,P,U){let B=U.wireframe===!0,$=n[w.id];$===void 0&&($={},n[w.id]=$);let Y=$[P.id];Y===void 0&&(Y={},$[P.id]=Y);let X=Y[B];return X===void 0&&(X=d(l()),Y[B]=X),X}function d(w){let P=[],U=[],B=[];for(let $=0;$<t;$++)P[$]=0,U[$]=0,B[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:B,object:w,attributes:{},index:null}}function f(w,P,U,B){let $=r.attributes,Y=P.attributes,X=0,ie=U.getAttributes();for(let G in ie)if(ie[G].location>=0){let te=$[G],ue=Y[G];if(ue===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(ue=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(ue=w.instanceColor)),te===void 0||te.attribute!==ue||ue&&te.data!==ue.data)return!0;X++}return r.attributesNum!==X||r.index!==B}function g(w,P,U,B){let $={},Y=P.attributes,X=0,ie=U.getAttributes();for(let G in ie)if(ie[G].location>=0){let te=Y[G];te===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(te=w.instanceColor));let ue={};ue.attribute=te,te&&te.data&&(ue.data=te.data),$[G]=ue,X++}r.attributes=$,r.attributesNum=X,r.index=B}function x(){let w=r.newAttributes;for(let P=0,U=w.length;P<U;P++)w[P]=0}function m(w){p(w,0)}function p(w,P){let U=r.newAttributes,B=r.enabledAttributes,$=r.attributeDivisors;U[w]=1,B[w]===0&&(i.enableVertexAttribArray(w),B[w]=1),$[w]!==P&&(i.vertexAttribDivisor(w,P),$[w]=P)}function M(){let w=r.newAttributes,P=r.enabledAttributes;for(let U=0,B=P.length;U<B;U++)P[U]!==w[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function b(w,P,U,B,$,Y,X){X===!0?i.vertexAttribIPointer(w,P,U,$,Y):i.vertexAttribPointer(w,P,U,B,$,Y)}function _(w,P,U,B){x();let $=B.attributes,Y=U.getAttributes(),X=P.defaultAttributeValues;for(let ie in Y){let G=Y[ie];if(G.location>=0){let q=$[ie];if(q===void 0&&(ie==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),ie==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),q!==void 0){let te=q.normalized,ue=q.itemSize,Te=e.get(q);if(Te===void 0)continue;let ke=Te.buffer,Ge=Te.type,Pe=Te.bytesPerElement,H=Ge===i.INT||Ge===i.UNSIGNED_INT||q.gpuType===ac;if(q.isInterleavedBufferAttribute){let Z=q.data,ge=Z.stride,J=q.offset;if(Z.isInstancedInterleavedBuffer){for(let he=0;he<G.locationSize;he++)p(G.location+he,Z.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let he=0;he<G.locationSize;he++)m(G.location+he);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let he=0;he<G.locationSize;he++)b(G.location+he,ue/G.locationSize,Ge,te,ge*Pe,(J+ue/G.locationSize*he)*Pe,H)}else{if(q.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)p(G.location+Z,q.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Z=0;Z<G.locationSize;Z++)m(G.location+Z);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let Z=0;Z<G.locationSize;Z++)b(G.location+Z,ue/G.locationSize,Ge,te,ue*Pe,ue/G.locationSize*Z*Pe,H)}}else if(X!==void 0){let te=X[ie];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(G.location,te);break;case 3:i.vertexAttrib3fv(G.location,te);break;case 4:i.vertexAttrib4fv(G.location,te);break;default:i.vertexAttrib1fv(G.location,te)}}}}M()}function T(){I();for(let w in n){let P=n[w];for(let U in P){let B=P[U];for(let $ in B)u(B[$].object),delete B[$];delete P[U]}delete n[w]}}function v(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let U in P){let B=P[U];for(let $ in B)u(B[$].object),delete B[$];delete P[U]}delete n[w.id]}function C(w){for(let P in n){let U=n[P];if(U[w.id]===void 0)continue;let B=U[w.id];for(let $ in B)u(B[$].object),delete B[$];delete U[w.id]}}function I(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function I_(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function P_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==gn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let I=C===Mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Wn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Rn&&!I)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:T,maxSamples:v}}function L_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Zn,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,b=M*4,_=p.clippingState||null;l.value=_,_=u(g,d,b,f);for(let T=0;T!==b;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=f;b!==x;++b,_+=4)o.copy(h[b]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function D_(i){let e=new WeakMap;function t(o,a){return a===sc?o.mapping=vs:a===rc&&(o.mapping=bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sc||a===rc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ba(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ar=4,dp=[.125,.215,.35,.446,.526,.582],As=20,Ru=new wi,fp=new Be,Iu=null,Pu=0,Lu=0,Du=!1,Es=(1+Math.sqrt(5))/2,Er=1/Es,pp=[new L(-Es,Er,0),new L(Es,Er,0),new L(-Er,0,Es),new L(Er,0,Es),new L(0,Es,-Er),new L(0,Es,Er),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],N_=new L,Rr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=N_}=r;Iu=this._renderer.getRenderTarget(),Pu=this._renderer.getActiveCubeFace(),Lu=this._renderer.getActiveMipmapLevel(),Du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Iu,Pu,Lu),this._renderer.xr.enabled=Du,e.scissorTest=!1,Wc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vs||e.mapping===bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Iu=this._renderer.getRenderTarget(),Pu=this._renderer.getActiveCubeFace(),Lu=this._renderer.getActiveMipmapLevel(),Du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:Mr,format:gn,colorSpace:Bt,depthBuffer:!1},s=mp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U_(r)),this._blurMaterial=F_(r,e,t)}return s}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,Ru)}_sceneToCubeUV(e,t,n,s,r){let l=new Dt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(fp),h.toneMapping=Ai,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Hn({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),m=new ut(new ei,x),p=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(fp),p=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let T=this._cubeSize;Wc(s,_*T,b>2?T:0,T,T),h.setRenderTarget(s),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===vs||e.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Wc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ru)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=pp[(s-r-1)%pp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ut(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*As-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):As;m>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${As}`);let p=[],M=0;for(let C=0;C<As;++C){let I=C/x,S=Math.exp(-I*I/2);p.push(S),C===0?M+=S:C<m&&(M+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let _=this._sizeLods[s],T=3*_*(s>b-Ar?s-b+Ar:0),v=4*(this._cubeSize-_);Wc(t,T,v,3*_,2*_),l.setRenderTarget(t),l.render(h,Ru)}};function U_(i){let e=[],t=[],n=[],s=i,r=i-Ar+1+dp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ar?l=dp[o-i+Ar-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),b=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let v=0;v<f;v++){let C=v%3*2/3-1,I=v>2?0:-1,S=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];M.set(S,x*g*v),b.set(d,m*g*v);let w=[v,v,v,v,v,v];_.set(w,p*g*v)}let T=new en;T.setAttribute("position",new Tt(M,x)),T.setAttribute("uv",new Tt(b,m)),T.setAttribute("faceIndex",new Tt(_,p)),e.push(T),s>Ar&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function mp(i,e,t){let n=new Qn(i,e,t);return n.texture.mapping=Io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function F_(i,e,t){let n=new Float32Array(As),s=new L(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gu(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function gp(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gu(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function xp(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Gu(){return`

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
	`}function O_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===sc||l===rc,u=l===vs||l===bs;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Rr(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Rr(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function B_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function k_(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let b=0,_=M.length;b<_;b+=3){let T=M[b+0],v=M[b+1],C=M[b+2];d.push(T,v,v,C,C,T)}}else if(g!==void 0){let M=g.array;x=g.version;for(let b=0,_=M.length/3-1;b<_;b+=3){let T=b+0,v=b+1,C=b+2;d.push(T,v,v,C,C,T)}}else return;let m=new(wu(d)?co:ao)(d,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function z_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function H_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function V_(i,e,t){let n=new WeakMap,s=new nt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let v=new Float32Array(_*T*4*h),C=new ro(v,_,T,h);C.type=Rn,C.needsUpdate=!0;let I=b*4;for(let w=0;w<h;w++){let P=m[w],U=p[w],B=M[w],$=_*T*4*w;for(let Y=0;Y<P.count;Y++){let X=Y*I;f===!0&&(s.fromBufferAttribute(P,Y),v[$+X+0]=s.x,v[$+X+1]=s.y,v[$+X+2]=s.z,v[$+X+3]=0),g===!0&&(s.fromBufferAttribute(U,Y),v[$+X+4]=s.x,v[$+X+5]=s.y,v[$+X+6]=s.z,v[$+X+7]=0),x===!0&&(s.fromBufferAttribute(B,Y),v[$+X+8]=s.x,v[$+X+9]=s.y,v[$+X+10]=s.z,v[$+X+11]=B.itemSize===4?s.w:1)}}d={count:h,texture:C,size:new Ke(_,T)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function G_(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Fp=new Nt,_p=new _o(1,1),Op=new ro,Bp=new Fa,kp=new uo,yp=[],vp=[],bp=new Float32Array(16),Mp=new Float32Array(9),Sp=new Float32Array(4);function Ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yp[s];if(r===void 0&&(r=new Float32Array(s),yp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qc(i,e){let t=vp[e];t===void 0&&(t=new Int32Array(e),vp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function W_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function Y_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;Sp.set(n),i.uniformMatrix2fv(this.addr,!1,Sp),It(t,n)}}function K_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;Mp.set(n),i.uniformMatrix3fv(this.addr,!1,Mp),It(t,n)}}function Z_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;bp.set(n),i.uniformMatrix4fv(this.addr,!1,bp),It(t,n)}}function J_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function Q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_p.compareFunction=vu,r=_p):r=Fp,t.setTexture2D(e||r,s)}function oy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bp,s)}function ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||kp,s)}function cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Op,s)}function ly(i){switch(i){case 5126:return W_;case 35664:return $_;case 35665:return X_;case 35666:return q_;case 35674:return Y_;case 35675:return K_;case 35676:return Z_;case 5124:case 35670:return J_;case 35667:case 35671:return j_;case 35668:case 35672:return Q_;case 35669:case 35673:return ey;case 5125:return ty;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return cy}}function uy(i,e){i.uniform1fv(this.addr,e)}function hy(i,e){let t=Ir(e,this.size,2);i.uniform2fv(this.addr,t)}function dy(i,e){let t=Ir(e,this.size,3);i.uniform3fv(this.addr,t)}function fy(i,e){let t=Ir(e,this.size,4);i.uniform4fv(this.addr,t)}function py(i,e){let t=Ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function my(i,e){let t=Ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gy(i,e){let t=Ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xy(i,e){i.uniform1iv(this.addr,e)}function _y(i,e){i.uniform2iv(this.addr,e)}function yy(i,e){i.uniform3iv(this.addr,e)}function vy(i,e){i.uniform4iv(this.addr,e)}function by(i,e){i.uniform1uiv(this.addr,e)}function My(i,e){i.uniform2uiv(this.addr,e)}function Sy(i,e){i.uniform3uiv(this.addr,e)}function wy(i,e){i.uniform4uiv(this.addr,e)}function Ty(i,e,t){let n=this.cache,s=e.length,r=qc(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Fp,r[o])}function Ey(i,e,t){let n=this.cache,s=e.length,r=qc(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bp,r[o])}function Ay(i,e,t){let n=this.cache,s=e.length,r=qc(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||kp,r[o])}function Cy(i,e,t){let n=this.cache,s=e.length,r=qc(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Op,r[o])}function Ry(i){switch(i){case 5126:return uy;case 35664:return hy;case 35665:return dy;case 35666:return fy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return xy;case 35667:case 35671:return _y;case 35668:case 35672:return yy;case 35669:case 35673:return vy;case 5125:return by;case 36294:return My;case 36295:return Sy;case 36296:return wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Cy}}var Uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ly(t.type)}},Fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ry(t.type)}},Ou=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Nu=/(\w+)(\])?(\[|\.)?/g;function wp(i,e){i.seq.push(e),i.map[e.id]=e}function Iy(i,e,t){let n=i.name,s=n.length;for(Nu.lastIndex=0;;){let r=Nu.exec(n),o=Nu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wp(t,c===void 0?new Uu(a,i,e):new Fu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Ou(a),wp(t,h)),t=h}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Iy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Tp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Py=37297,Ly=0;function Dy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ep=new We;function Ny(i){Qe._getMatrix(Ep,Qe.workingColorSpace,i);let e=`mat3( ${Ep.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case io:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ap(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Dy(i.getShaderSource(e),a)}else return r}function Uy(i,e){let t=Ny(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fy(i,e){let t;switch(e){case Hf:t="Linear";break;case Vf:t="Reinhard";break;case Gf:t="Cineon";break;case Wf:t="ACESFilmic";break;case Xf:t="AgX";break;case qf:t="Neutral";break;case $f:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $c=new L;function Oy(){Qe.getLuminanceCoefficients($c);let i=$c.x.toFixed(4),e=$c.y.toFixed(4),t=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function By(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function ky(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Fo(i){return i!==""}function Cp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bu(i){return i.replace(Hy,Gy)}var Vy=new Map;function Gy(i,e){let t=Ye[e];if(t===void 0){let n=Vy.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bu(t)}var Wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(i){return i.replace(Wy,$y)}function $y(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Xy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===au?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===vf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function qy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vs:case bs:e="ENVMAP_TYPE_CUBE";break;case Io:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case bs:e="ENVMAP_MODE_REFRACTION";break}return e}function Ky(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ic:e="ENVMAP_BLENDING_MULTIPLY";break;case kf:e="ENVMAP_BLENDING_MIX";break;case zf:e="ENVMAP_BLENDING_ADD";break}return e}function Zy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Jy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Xy(t),c=qy(t),u=Yy(t),h=Ky(t),d=Zy(t),f=By(t),g=ky(r),x=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fo).join(`
`),p.length>0&&(p+=`
`)):(m=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),p=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ai?Fy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Uy("linearToOutputTexel",t.outputColorSpace),Oy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),o=Bu(o),o=Cp(o,t),o=Rp(o,t),a=Bu(a),a=Cp(a,t),a=Rp(a,t),o=Ip(o),a=Ip(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+o,_=M+p+a,T=Tp(s,s.VERTEX_SHADER,b),v=Tp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,v),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(T)||"",$=s.getShaderInfoLog(v)||"",Y=U.trim(),X=B.trim(),ie=$.trim(),G=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,v);else{let te=Ap(s,T,"vertex"),ue=Ap(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Y+`
`+te+`
`+ue)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(X===""||ie==="")&&(q=!1);q&&(P.diagnostics={runnable:G,programLog:Y,vertexShader:{log:X,prefix:m},fragmentShader:{log:ie,prefix:p}})}s.deleteShader(T),s.deleteShader(v),I=new Cr(s,x),S=zy(s,x)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,Py)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ly++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=v,this}var jy=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zu(e),t.set(e,n)),n}},zu=class{constructor(e){this.id=jy++,this.code=e,this.usedTimes=0}};function Qy(i,e,t,n,s,r,o){let a=new oo,l=new ku,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,w,P,U,B){let $=U.fog,Y=B.geometry,X=S.isMeshStandardMaterial?U.environment:null,ie=(S.isMeshStandardMaterial?t:e).get(S.envMap||X),G=ie&&ie.mapping===Io?ie.image.height:null,q=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let te=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ue=te!==void 0?te.length:0,Te=0;Y.morphAttributes.position!==void 0&&(Te=1),Y.morphAttributes.normal!==void 0&&(Te=2),Y.morphAttributes.color!==void 0&&(Te=3);let ke,Ge,Pe,H;if(q){let it=oi[q];ke=it.vertexShader,Ge=it.fragmentShader}else ke=S.vertexShader,Ge=S.fragmentShader,l.update(S),Pe=l.getVertexShaderID(S),H=l.getFragmentShaderID(S);let Z=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),J=B.isInstancedMesh===!0,he=B.isBatchedMesh===!0,V=!!S.map,ne=!!S.matcap,R=!!ie,qe=!!S.aoMap,Ne=!!S.lightMap,Le=!!S.bumpMap,_e=!!S.normalMap,et=!!S.displacementMap,ye=!!S.emissiveMap,Fe=!!S.metalnessMap,xt=!!S.roughnessMap,ht=S.anisotropy>0,A=S.clearcoat>0,y=S.dispersion>0,O=S.iridescence>0,W=S.sheen>0,Q=S.transmission>0,K=ht&&!!S.anisotropyMap,Re=A&&!!S.clearcoatMap,ce=A&&!!S.clearcoatNormalMap,Ee=A&&!!S.clearcoatRoughnessMap,Ae=O&&!!S.iridescenceMap,oe=O&&!!S.iridescenceThicknessMap,me=W&&!!S.sheenColorMap,ze=W&&!!S.sheenRoughnessMap,Ce=!!S.specularMap,fe=!!S.specularColorMap,$e=!!S.specularIntensityMap,D=Q&&!!S.transmissionMap,ae=Q&&!!S.thicknessMap,le=!!S.gradientMap,Me=!!S.alphaMap,se=S.alphaTest>0,j=!!S.alphaHash,we=!!S.extensions,Ve=Ai;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ve=i.toneMapping);let dt={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:ke,fragmentShader:Ge,defines:S.defines,customVertexShaderID:Pe,customFragmentShaderID:H,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:he,batchingColor:he&&B._colorsTexture!==null,instancing:J,instancingColor:J&&B.instanceColor!==null,instancingMorph:J&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Bt,alphaToCoverage:!!S.alphaToCoverage,map:V,matcap:ne,envMap:R,envMapMode:R&&ie.mapping,envMapCubeUVHeight:G,aoMap:qe,lightMap:Ne,bumpMap:Le,normalMap:_e,displacementMap:d&&et,emissiveMap:ye,normalMapObjectSpace:_e&&S.normalMapType===jf,normalMapTangentSpace:_e&&S.normalMapType===Vc,metalnessMap:Fe,roughnessMap:xt,anisotropy:ht,anisotropyMap:K,clearcoat:A,clearcoatMap:Re,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ee,dispersion:y,iridescence:O,iridescenceMap:Ae,iridescenceThicknessMap:oe,sheen:W,sheenColorMap:me,sheenRoughnessMap:ze,specularMap:Ce,specularColorMap:fe,specularIntensityMap:$e,transmission:Q,transmissionMap:D,thicknessMap:ae,gradientMap:le,opaque:S.transparent===!1&&S.blending===ls&&S.alphaToCoverage===!1,alphaMap:Me,alphaTest:se,alphaHash:j,combine:S.combine,mapUv:V&&x(S.map.channel),aoMapUv:qe&&x(S.aoMap.channel),lightMapUv:Ne&&x(S.lightMap.channel),bumpMapUv:Le&&x(S.bumpMap.channel),normalMapUv:_e&&x(S.normalMap.channel),displacementMapUv:et&&x(S.displacementMap.channel),emissiveMapUv:ye&&x(S.emissiveMap.channel),metalnessMapUv:Fe&&x(S.metalnessMap.channel),roughnessMapUv:xt&&x(S.roughnessMap.channel),anisotropyMapUv:K&&x(S.anisotropyMap.channel),clearcoatMapUv:Re&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:me&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(S.sheenRoughnessMap.channel),specularMapUv:Ce&&x(S.specularMap.channel),specularColorMapUv:fe&&x(S.specularColorMap.channel),specularIntensityMapUv:$e&&x(S.specularIntensityMap.channel),transmissionMapUv:D&&x(S.transmissionMap.channel),thicknessMapUv:ae&&x(S.thicknessMap.channel),alphaMapUv:Me&&x(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(_e||ht),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Y.attributes.uv&&(V||Me),fog:!!$,useFog:S.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:B.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Te,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:V&&S.map.isVideoTexture===!0&&Qe.getTransfer(S.map.colorSpace)===ot,decodeVideoTextureEmissive:ye&&S.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(S.emissiveMap.colorSpace)===ot,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===cn,flipSided:S.side===kt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:we&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&S.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)w.push(P),w.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(M(w,S),b(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function M(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function b(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let w=g[S.type],P;if(w){let U=oi[w];P=lp.clone(U.uniforms)}else P=S.uniforms;return P}function T(S,w){let P;for(let U=0,B=u.length;U<B;U++){let $=u[U];if($.cacheKey===w){P=$,++P.usedTimes;break}}return P===void 0&&(P=new Jy(i,w,S,r),u.push(P)),P}function v(S){if(--S.usedTimes===0){let w=u.indexOf(S);u[w]=u[u.length-1],u.pop(),S.destroy()}}function C(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:v,releaseShaderCache:C,programs:u,dispose:I}}function ev(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function tv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Lp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||tv),n.length>1&&n.sort(d||Lp),s.length>1&&s.sort(d||Lp)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function nv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Dp,i.set(n,[o])):s>=r.length?(o=new Dp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function iv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Be};break;case"SpotLight":t={position:new L,direction:new L,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var rv=0;function ov(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function av(i){let e=new iv,t=sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Xe,o=new Xe;function a(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,b=0,_=0,T=0,v=0,C=0;c.sort(ov);for(let S=0,w=c.length;S<w;S++){let P=c[S],U=P.color,B=P.intensity,$=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=U.r*B,h+=U.g*B,d+=U.b*B;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],B);C++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ie=P.shadow,G=t.get(P);G.shadowIntensity=ie.intensity,G.shadowBias=ie.bias,G.shadowNormalBias=ie.normalBias,G.shadowRadius=ie.radius,G.shadowMapSize=ie.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=X,f++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(U).multiplyScalar(B),X.distance=$,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[x]=X;let ie=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,ie.updateMatrices(P),P.castShadow&&v++),n.spotLightMatrix[x]=ie.matrix,P.castShadow){let G=t.get(P);G.shadowIntensity=ie.intensity,G.shadowBias=ie.bias,G.shadowNormalBias=ie.normalBias,G.shadowRadius=ie.radius,G.shadowMapSize=ie.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=Y,_++}x++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(U).multiplyScalar(B),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=X,m++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let ie=P.shadow,G=t.get(P);G.shadowIntensity=ie.intensity,G.shadowBias=ie.bias,G.shadowNormalBias=ie.normalBias,G.shadowRadius=ie.radius,G.shadowMapSize=ie.mapSize,G.shadowCameraNear=ie.camera.near,G.shadowCameraFar=ie.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=X,g++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(B),X.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==T||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+T-v,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=C,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=T,I.numLightProbes=C,n.version=rv++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let b=c[p];if(b.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(b.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Np(i){let e=new av(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function cv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Np(i),e.set(s,[a])):r>=o.length?(a=new Np(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uv=`uniform sampler2D shadow_pass;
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
}`;function hv(i,e,t){let n=new mr,s=new Ke,r=new Ke,o=new nt,a=new Ha({depthPacking:Jf}),l=new Va,c={},u=t.maxTextureSize,h={[zn]:kt,[kt]:zn,[cn]:cn},d=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:lv,fragmentShader:uv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new en;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ut(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=au;let p=this.type;this.render=function(v,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;let S=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ei),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=p!==ri&&this.type===ri,$=p===ri&&this.type!==ri;for(let Y=0,X=v.length;Y<X;Y++){let ie=v[Y],G=ie.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let q=G.getFrameExtents();if(s.multiply(q),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,G.mapSize.y=r.y)),G.map===null||B===!0||$===!0){let ue=this.type!==ri?{minFilter:Ot,magFilter:Ot}:{};G.map!==null&&G.map.dispose(),G.map=new Qn(s.x,s.y,ue),G.map.texture.name=ie.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let te=G.getViewportCount();for(let ue=0;ue<te;ue++){let Te=G.getViewport(ue);o.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),U.viewport(o),G.updateMatrices(ie,ue),n=G.getFrustum(),_(C,I,G.camera,ie,this.type)}G.isPointLightShadow!==!0&&this.type===ri&&M(G,I),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,w,P)};function M(v,C){let I=e.update(x);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Qn(s.x,s.y)),d.uniforms.shadow_pass.value=v.map.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(C,null,I,d,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(C,null,I,f,x,null)}function b(v,C,I,S){let w=null,P=I.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(P!==void 0)w=P;else if(w=I.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let U=w.uuid,B=C.uuid,$=c[U];$===void 0&&($={},c[U]=$);let Y=$[B];Y===void 0&&(Y=w.clone(),$[B]=Y,C.addEventListener("dispose",T)),w=Y}if(w.visible=C.visible,w.wireframe=C.wireframe,S===ri?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:h[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let U=i.properties.get(w);U.light=I}return w}function _(v,C,I,S,w){if(v.visible===!1)return;if(v.layers.test(C.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&w===ri)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,v.matrixWorld);let B=e.update(v),$=v.material;if(Array.isArray($)){let Y=B.groups;for(let X=0,ie=Y.length;X<ie;X++){let G=Y[X],q=$[G.materialIndex];if(q&&q.visible){let te=b(v,q,S,w);v.onBeforeShadow(i,v,C,I,B,te,G),i.renderBufferDirect(I,null,B,te,v,G),v.onAfterShadow(i,v,C,I,B,te,G)}}}else if($.visible){let Y=b(v,$,S,w);v.onBeforeShadow(i,v,C,I,B,Y,null),i.renderBufferDirect(I,null,B,Y,v,null),v.onAfterShadow(i,v,C,I,B,Y,null)}}let U=v.children;for(let B=0,$=U.length;B<$;B++)_(U[B],C,I,S,w)}function T(v){v.target.removeEventListener("dispose",T);for(let I in c){let S=c[I],w=v.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var dv={[Za]:Ja,[ja]:tc,[Qa]:nc,[us]:ec,[Ja]:Za,[tc]:ja,[nc]:Qa,[ec]:us};function fv(i,e){function t(){let D=!1,ae=new nt,le=null,Me=new nt(0,0,0,0);return{setMask:function(se){le!==se&&!D&&(i.colorMask(se,se,se,se),le=se)},setLocked:function(se){D=se},setClear:function(se,j,we,Ve,dt){dt===!0&&(se*=Ve,j*=Ve,we*=Ve),ae.set(se,j,we,Ve),Me.equals(ae)===!1&&(i.clearColor(se,j,we,Ve),Me.copy(ae))},reset:function(){D=!1,le=null,Me.set(-1,0,0,0)}}}function n(){let D=!1,ae=!1,le=null,Me=null,se=null;return{setReversed:function(j){if(ae!==j){let we=e.get("EXT_clip_control");j?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),ae=j;let Ve=se;se=null,this.setClear(Ve)}},getReversed:function(){return ae},setTest:function(j){j?Z(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(j){le!==j&&!D&&(i.depthMask(j),le=j)},setFunc:function(j){if(ae&&(j=dv[j]),Me!==j){switch(j){case Za:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case ec:i.depthFunc(i.GEQUAL);break;case tc:i.depthFunc(i.GREATER);break;case nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=j}},setLocked:function(j){D=j},setClear:function(j){se!==j&&(ae&&(j=1-j),i.clearDepth(j),se=j)},reset:function(){D=!1,le=null,Me=null,se=null,ae=!1}}}function s(){let D=!1,ae=null,le=null,Me=null,se=null,j=null,we=null,Ve=null,dt=null;return{setTest:function(it){D||(it?Z(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(it){ae!==it&&!D&&(i.stencilMask(it),ae=it)},setFunc:function(it,hi,qn){(le!==it||Me!==hi||se!==qn)&&(i.stencilFunc(it,hi,qn),le=it,Me=hi,se=qn)},setOp:function(it,hi,qn){(j!==it||we!==hi||Ve!==qn)&&(i.stencilOp(it,hi,qn),j=it,we=hi,Ve=qn)},setLocked:function(it){D=it},setClear:function(it){dt!==it&&(i.clearStencil(it),dt=it)},reset:function(){D=!1,ae=null,le=null,Me=null,se=null,j=null,we=null,Ve=null,dt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,b=null,_=null,T=null,v=null,C=new Be(0,0,0),I=0,S=!1,w=null,P=null,U=null,B=null,$=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ie=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=ie>=1):G.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=ie>=2);let q=null,te={},ue=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),ke=new nt().fromArray(ue),Ge=new nt().fromArray(Te);function Pe(D,ae,le,Me){let se=new Uint8Array(4),j=i.createTexture();i.bindTexture(D,j),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<le;we++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(ae+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return j}let H={};H[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(us),Le(!1),_e(ou),Z(i.CULL_FACE),qe(Ei);function Z(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function ge(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function J(D,ae){return h[D]!==ae?(i.bindFramebuffer(D,ae),h[D]=ae,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ae),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function he(D,ae){let le=f,Me=!1;if(D){le=d.get(ae),le===void 0&&(le=[],d.set(ae,le));let se=D.textures;if(le.length!==se.length||le[0]!==i.COLOR_ATTACHMENT0){for(let j=0,we=se.length;j<we;j++)le[j]=i.COLOR_ATTACHMENT0+j;le.length=se.length,Me=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Me=!0);Me&&i.drawBuffers(le)}function V(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let ne={[Gi]:i.FUNC_ADD,[Mf]:i.FUNC_SUBTRACT,[Sf]:i.FUNC_REVERSE_SUBTRACT};ne[wf]=i.MIN,ne[Tf]=i.MAX;let R={[Ef]:i.ZERO,[Af]:i.ONE,[Cf]:i.SRC_COLOR,[Pa]:i.SRC_ALPHA,[Nf]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[If]:i.DST_ALPHA,[Rf]:i.ONE_MINUS_SRC_COLOR,[La]:i.ONE_MINUS_SRC_ALPHA,[Df]:i.ONE_MINUS_DST_COLOR,[Pf]:i.ONE_MINUS_DST_ALPHA,[Uf]:i.CONSTANT_COLOR,[Ff]:i.ONE_MINUS_CONSTANT_COLOR,[Of]:i.CONSTANT_ALPHA,[Bf]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(D,ae,le,Me,se,j,we,Ve,dt,it){if(D===Ei){x===!0&&(ge(i.BLEND),x=!1);return}if(x===!1&&(Z(i.BLEND),x=!0),D!==bf){if(D!==m||it!==S){if((p!==Gi||_!==Gi)&&(i.blendEquation(i.FUNC_ADD),p=Gi,_=Gi),it)switch(D){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFunc(i.ONE,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,b=null,T=null,v=null,C.set(0,0,0),I=0,m=D,S=it}return}se=se||ae,j=j||le,we=we||Me,(ae!==p||se!==_)&&(i.blendEquationSeparate(ne[ae],ne[se]),p=ae,_=se),(le!==M||Me!==b||j!==T||we!==v)&&(i.blendFuncSeparate(R[le],R[Me],R[j],R[we]),M=le,b=Me,T=j,v=we),(Ve.equals(C)===!1||dt!==I)&&(i.blendColor(Ve.r,Ve.g,Ve.b,dt),C.copy(Ve),I=dt),m=D,S=!1}function Ne(D,ae){D.side===cn?ge(i.CULL_FACE):Z(i.CULL_FACE);let le=D.side===kt;ae&&(le=!le),Le(le),D.blending===ls&&D.transparent===!1?qe(Ei):qe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Me=D.stencilWrite;a.setTest(Me),Me&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ye(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(D){w!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),w=D)}function _e(D){D!==_f?(Z(i.CULL_FACE),D!==P&&(D===ou?i.cullFace(i.BACK):D===yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),P=D}function et(D){D!==U&&(X&&i.lineWidth(D),U=D)}function ye(D,ae,le){D?(Z(i.POLYGON_OFFSET_FILL),(B!==ae||$!==le)&&(i.polygonOffset(ae,le),B=ae,$=le)):ge(i.POLYGON_OFFSET_FILL)}function Fe(D){D?Z(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function xt(D){D===void 0&&(D=i.TEXTURE0+Y-1),q!==D&&(i.activeTexture(D),q=D)}function ht(D,ae,le){le===void 0&&(q===null?le=i.TEXTURE0+Y-1:le=q);let Me=te[le];Me===void 0&&(Me={type:void 0,texture:void 0},te[le]=Me),(Me.type!==D||Me.texture!==ae)&&(q!==le&&(i.activeTexture(le),q=le),i.bindTexture(D,ae||H[D]),Me.type=D,Me.texture=ae)}function A(){let D=te[q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(D){ke.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ke.copy(D))}function ze(D){Ge.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Ge.copy(D))}function Ce(D,ae){let le=c.get(ae);le===void 0&&(le=new WeakMap,c.set(ae,le));let Me=le.get(D);Me===void 0&&(Me=i.getUniformBlockIndex(ae,D.name),le.set(D,Me))}function fe(D,ae){let Me=c.get(ae).get(D);l.get(ae)!==Me&&(i.uniformBlockBinding(ae,Me,D.__bindingPointIndex),l.set(ae,Me))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},q=null,te={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,b=null,_=null,T=null,v=null,C=new Be(0,0,0),I=0,S=!1,w=null,P=null,U=null,B=null,$=null,ke.set(0,0,i.canvas.width,i.canvas.height),Ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:ge,bindFramebuffer:J,drawBuffers:he,useProgram:V,setBlending:qe,setMaterial:Ne,setFlipSided:Le,setCullFace:_e,setLineWidth:et,setPolygonOffset:ye,setScissorTest:Fe,activeTexture:xt,bindTexture:ht,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:O,texImage2D:Ae,texImage3D:oe,updateUBOMapping:Ce,uniformBlockBinding:fe,texStorage2D:ce,texStorage3D:Ee,texSubImage2D:W,texSubImage3D:Q,compressedTexSubImage2D:K,compressedTexSubImage3D:Re,scissor:me,viewport:ze,reset:$e}}function pv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return f?new OffscreenCanvas(A,y):cr("canvas")}function x(A,y,O){let W=1,Q=ht(A);if((Q.width>O||Q.height>O)&&(W=O/Math.max(Q.width,Q.height)),W<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let K=Math.floor(W*Q.width),Re=Math.floor(W*Q.height);h===void 0&&(h=g(K,Re));let ce=y?g(K,Re):h;return ce.width=K,ce.height=Re,ce.getContext("2d").drawImage(A,0,0,K,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+Re+")."),ce}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,y,O,W,Q=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=y;if(y===i.RED&&(O===i.FLOAT&&(K=i.R32F),O===i.HALF_FLOAT&&(K=i.R16F),O===i.UNSIGNED_BYTE&&(K=i.R8)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.R8UI),O===i.UNSIGNED_SHORT&&(K=i.R16UI),O===i.UNSIGNED_INT&&(K=i.R32UI),O===i.BYTE&&(K=i.R8I),O===i.SHORT&&(K=i.R16I),O===i.INT&&(K=i.R32I)),y===i.RG&&(O===i.FLOAT&&(K=i.RG32F),O===i.HALF_FLOAT&&(K=i.RG16F),O===i.UNSIGNED_BYTE&&(K=i.RG8)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RG8UI),O===i.UNSIGNED_SHORT&&(K=i.RG16UI),O===i.UNSIGNED_INT&&(K=i.RG32UI),O===i.BYTE&&(K=i.RG8I),O===i.SHORT&&(K=i.RG16I),O===i.INT&&(K=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RGB8UI),O===i.UNSIGNED_SHORT&&(K=i.RGB16UI),O===i.UNSIGNED_INT&&(K=i.RGB32UI),O===i.BYTE&&(K=i.RGB8I),O===i.SHORT&&(K=i.RGB16I),O===i.INT&&(K=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),O===i.UNSIGNED_INT&&(K=i.RGBA32UI),O===i.BYTE&&(K=i.RGBA8I),O===i.SHORT&&(K=i.RGBA16I),O===i.INT&&(K=i.RGBA32I)),y===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),y===i.RGBA){let Re=Q?io:Qe.getTransfer(W);O===i.FLOAT&&(K=i.RGBA32F),O===i.HALF_FLOAT&&(K=i.RGBA16F),O===i.UNSIGNED_BYTE&&(K=Re===ot?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(A,y){let O;return A?y===null||y===Xi||y===Sr?O=i.DEPTH24_STENCIL8:y===Rn?O=i.DEPTH32F_STENCIL8:y===br&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Xi||y===Sr?O=i.DEPTH_COMPONENT24:y===Rn?O=i.DEPTH_COMPONENT32F:y===br&&(O=i.DEPTH_COMPONENT16),O}function T(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ot&&A.minFilter!==Jt?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function v(A){let y=A.target;y.removeEventListener("dispose",v),I(y),y.isVideoTexture&&u.delete(y)}function C(A){let y=A.target;y.removeEventListener("dispose",C),w(y)}function I(A){let y=n.get(A);if(y.__webglInit===void 0)return;let O=A.source,W=d.get(O);if(W){let Q=W[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(A),Object.keys(W).length===0&&d.delete(O)}n.remove(A)}function S(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let O=A.source,W=d.get(O);delete W[y.__cacheKey],o.memory.textures--}function w(A){let y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(y.__webglFramebuffer[W]))for(let Q=0;Q<y.__webglFramebuffer[W].length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[W][Q]);else i.deleteFramebuffer(y.__webglFramebuffer[W]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[W])}else{if(Array.isArray(y.__webglFramebuffer))for(let W=0;W<y.__webglFramebuffer.length;W++)i.deleteFramebuffer(y.__webglFramebuffer[W]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let W=0;W<y.__webglColorRenderbuffer.length;W++)y.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[W]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let O=A.textures;for(let W=0,Q=O.length;W<Q;W++){let K=n.get(O[W]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(O[W])}n.remove(A)}let P=0;function U(){P=0}function B(){let A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function $(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function Y(A,y){let O=n.get(A);if(A.isVideoTexture&&Fe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let W=A.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(O,A,y);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function X(A,y){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){H(O,A,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function ie(A,y){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){H(O,A,y);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function G(A,y){let O=n.get(A);if(A.version>0&&O.__version!==A.version){Z(O,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}let q={[Wi]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[or]:i.MIRRORED_REPEAT},te={[Ot]:i.NEAREST,[oc]:i.NEAREST_MIPMAP_NEAREST,[Ms]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[vr]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},ue={[Qf]:i.NEVER,[rp]:i.ALWAYS,[ep]:i.LESS,[vu]:i.LEQUAL,[tp]:i.EQUAL,[sp]:i.GEQUAL,[np]:i.GREATER,[ip]:i.NOTEQUAL};function Te(A,y){if(y.type===Rn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Jt||y.magFilter===vr||y.magFilter===Ms||y.magFilter===Gn||y.minFilter===Jt||y.minFilter===vr||y.minFilter===Ms||y.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,q[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,q[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,q[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,te[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,te[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ue[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ot||y.minFilter!==Ms&&y.minFilter!==Gn||y.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ke(A,y){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",v));let W=y.source,Q=d.get(W);Q===void 0&&(Q={},d.set(W,Q));let K=$(y);if(K!==A.__cacheKey){Q[K]===void 0&&(Q[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Q[K].usedTimes++;let Re=Q[A.__cacheKey];Re!==void 0&&(Q[A.__cacheKey].usedTimes--,Re.usedTimes===0&&S(y)),A.__cacheKey=K,A.__webglTexture=Q[K].texture}return O}function Ge(A,y,O){return Math.floor(Math.floor(A/O)/y)}function Pe(A,y,O,W){let K=A.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,O,W,y.data);else{K.sort((oe,me)=>oe.start-me.start);let Re=0;for(let oe=1;oe<K.length;oe++){let me=K[Re],ze=K[oe],Ce=me.start+me.count,fe=Ge(ze.start,y.width,4),$e=Ge(me.start,y.width,4);ze.start<=Ce+1&&fe===$e&&Ge(ze.start+ze.count-1,y.width,4)===fe?me.count=Math.max(me.count,ze.start+ze.count-me.start):(++Re,K[Re]=ze)}K.length=Re+1;let ce=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let oe=0,me=K.length;oe<me;oe++){let ze=K[oe],Ce=Math.floor(ze.start/4),fe=Math.ceil(ze.count/4),$e=Ce%y.width,D=Math.floor(Ce/y.width),ae=fe,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,$e,D,ae,le,O,W,y.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ce),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function H(A,y,O){let W=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(W=i.TEXTURE_3D);let Q=ke(A,y),K=y.source;t.bindTexture(W,A.__webglTexture,i.TEXTURE0+O);let Re=n.get(K);if(K.version!==Re.__version||Q===!0){t.activeTexture(i.TEXTURE0+O);let ce=Qe.getPrimaries(Qe.workingColorSpace),Ee=y.colorSpace===Ci?null:Qe.getPrimaries(y.colorSpace),Ae=y.colorSpace===Ci||ce===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let oe=x(y.image,!1,s.maxTextureSize);oe=xt(y,oe);let me=r.convert(y.format,y.colorSpace),ze=r.convert(y.type),Ce=b(y.internalFormat,me,ze,y.colorSpace,y.isVideoTexture);Te(W,y);let fe,$e=y.mipmaps,D=y.isVideoTexture!==!0,ae=Re.__version===void 0||Q===!0,le=K.dataReady,Me=T(y,oe);if(y.isDepthTexture)Ce=_(y.format===wr,y.type),ae&&(D?t.texStorage2D(i.TEXTURE_2D,1,Ce,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Ce,oe.width,oe.height,0,me,ze,null));else if(y.isDataTexture)if($e.length>0){D&&ae&&t.texStorage2D(i.TEXTURE_2D,Me,Ce,$e[0].width,$e[0].height);for(let se=0,j=$e.length;se<j;se++)fe=$e[se],D?le&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,me,ze,fe.data):t.texImage2D(i.TEXTURE_2D,se,Ce,fe.width,fe.height,0,me,ze,fe.data);y.generateMipmaps=!1}else D?(ae&&t.texStorage2D(i.TEXTURE_2D,Me,Ce,oe.width,oe.height),le&&Pe(y,oe,me,ze)):t.texImage2D(i.TEXTURE_2D,0,Ce,oe.width,oe.height,0,me,ze,oe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Ce,$e[0].width,$e[0].height,oe.depth);for(let se=0,j=$e.length;se<j;se++)if(fe=$e[se],y.format!==gn)if(me!==null)if(D){if(le)if(y.layerUpdates.size>0){let we=Cu(fe.width,fe.height,y.format,y.type);for(let Ve of y.layerUpdates){let dt=fe.data.subarray(Ve*we/fe.data.BYTES_PER_ELEMENT,(Ve+1)*we/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Ve,fe.width,fe.height,1,me,dt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,fe.width,fe.height,oe.depth,me,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Ce,fe.width,fe.height,oe.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,fe.width,fe.height,oe.depth,me,ze,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Ce,fe.width,fe.height,oe.depth,0,me,ze,fe.data)}else{D&&ae&&t.texStorage2D(i.TEXTURE_2D,Me,Ce,$e[0].width,$e[0].height);for(let se=0,j=$e.length;se<j;se++)fe=$e[se],y.format!==gn?me!==null?D?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,me,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Ce,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?le&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,me,ze,fe.data):t.texImage2D(i.TEXTURE_2D,se,Ce,fe.width,fe.height,0,me,ze,fe.data)}else if(y.isDataArrayTexture)if(D){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Ce,oe.width,oe.height,oe.depth),le)if(y.layerUpdates.size>0){let se=Cu(oe.width,oe.height,y.format,y.type);for(let j of y.layerUpdates){let we=oe.data.subarray(j*se/oe.data.BYTES_PER_ELEMENT,(j+1)*se/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,oe.width,oe.height,1,me,ze,we)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,me,ze,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,oe.width,oe.height,oe.depth,0,me,ze,oe.data);else if(y.isData3DTexture)D?(ae&&t.texStorage3D(i.TEXTURE_3D,Me,Ce,oe.width,oe.height,oe.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,me,ze,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,oe.width,oe.height,oe.depth,0,me,ze,oe.data);else if(y.isFramebufferTexture){if(ae)if(D)t.texStorage2D(i.TEXTURE_2D,Me,Ce,oe.width,oe.height);else{let se=oe.width,j=oe.height;for(let we=0;we<Me;we++)t.texImage2D(i.TEXTURE_2D,we,Ce,se,j,0,me,ze,null),se>>=1,j>>=1}}else if($e.length>0){if(D&&ae){let se=ht($e[0]);t.texStorage2D(i.TEXTURE_2D,Me,Ce,se.width,se.height)}for(let se=0,j=$e.length;se<j;se++)fe=$e[se],D?le&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,me,ze,fe):t.texImage2D(i.TEXTURE_2D,se,Ce,me,ze,fe);y.generateMipmaps=!1}else if(D){if(ae){let se=ht(oe);t.texStorage2D(i.TEXTURE_2D,Me,Ce,se.width,se.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,ze,oe)}else t.texImage2D(i.TEXTURE_2D,0,Ce,me,ze,oe);m(y)&&p(W),Re.__version=K.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Z(A,y,O){if(y.image.length!==6)return;let W=ke(A,y),Q=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);let K=n.get(Q);if(Q.version!==K.__version||W===!0){t.activeTexture(i.TEXTURE0+O);let Re=Qe.getPrimaries(Qe.workingColorSpace),ce=y.colorSpace===Ci?null:Qe.getPrimaries(y.colorSpace),Ee=y.colorSpace===Ci||Re===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ae=y.isCompressedTexture||y.image[0].isCompressedTexture,oe=y.image[0]&&y.image[0].isDataTexture,me=[];for(let j=0;j<6;j++)!Ae&&!oe?me[j]=x(y.image[j],!0,s.maxCubemapSize):me[j]=oe?y.image[j].image:y.image[j],me[j]=xt(y,me[j]);let ze=me[0],Ce=r.convert(y.format,y.colorSpace),fe=r.convert(y.type),$e=b(y.internalFormat,Ce,fe,y.colorSpace),D=y.isVideoTexture!==!0,ae=K.__version===void 0||W===!0,le=Q.dataReady,Me=T(y,ze);Te(i.TEXTURE_CUBE_MAP,y);let se;if(Ae){D&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,$e,ze.width,ze.height);for(let j=0;j<6;j++){se=me[j].mipmaps;for(let we=0;we<se.length;we++){let Ve=se[we];y.format!==gn?Ce!==null?D?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,Ve.width,Ve.height,Ce,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,$e,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,Ve.width,Ve.height,Ce,fe,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,$e,Ve.width,Ve.height,0,Ce,fe,Ve.data)}}}else{if(se=y.mipmaps,D&&ae){se.length>0&&Me++;let j=ht(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,$e,j.width,j.height)}for(let j=0;j<6;j++)if(oe){D?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,me[j].width,me[j].height,Ce,fe,me[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,$e,me[j].width,me[j].height,0,Ce,fe,me[j].data);for(let we=0;we<se.length;we++){let dt=se[we].image[j].image;D?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,dt.width,dt.height,Ce,fe,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,$e,dt.width,dt.height,0,Ce,fe,dt.data)}}else{D?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ce,fe,me[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,$e,Ce,fe,me[j]);for(let we=0;we<se.length;we++){let Ve=se[we];D?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,Ce,fe,Ve.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,$e,Ce,fe,Ve.image[j])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),K.__version=Q.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ge(A,y,O,W,Q,K){let Re=r.convert(O.format,O.colorSpace),ce=r.convert(O.type),Ee=b(O.internalFormat,Re,ce,O.colorSpace),Ae=n.get(y),oe=n.get(O);if(oe.__renderTarget=y,!Ae.__hasExternalTextures){let me=Math.max(1,y.width>>K),ze=Math.max(1,y.height>>K);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,Ee,me,ze,y.depth,0,Re,ce,null):t.texImage2D(Q,K,Ee,me,ze,0,Re,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ye(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,Q,oe.__webglTexture,0,et(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,Q,oe.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(A,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let W=y.depthTexture,Q=W&&W.isDepthTexture?W.type:null,K=_(y.stencilBuffer,Q),Re=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=et(y);ye(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,K,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,K,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,A)}else{let W=y.textures;for(let Q=0;Q<W.length;Q++){let K=W[Q],Re=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),Ee=b(K.internalFormat,Re,ce,K.colorSpace),Ae=et(y);O&&ye(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Ee,y.width,y.height):ye(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,Ee,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(y.depthTexture);W.__renderTarget=y,(!W.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Y(y.depthTexture,0);let Q=W.__webglTexture,K=et(y);if(y.depthTexture.format===ar)ye(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(y.depthTexture.format===wr)ye(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function V(A){let y=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let W=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),W){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,W.removeEventListener("dispose",Q)};W.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=W}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let W=A.texture.mipmaps;W&&W.length>0?he(y.__webglFramebuffer[0],A):he(y.__webglFramebuffer,A)}else if(O){y.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[W]),y.__webglDepthbuffer[W]===void 0)y.__webglDepthbuffer[W]=i.createRenderbuffer(),J(y.__webglDepthbuffer[W],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,K)}}else{let W=A.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),J(y.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(A,y,O){let W=n.get(A);y!==void 0&&ge(W.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&V(A)}function R(A){let y=A.texture,O=n.get(A),W=n.get(y);A.addEventListener("dispose",C);let Q=A.textures,K=A.isWebGLCubeRenderTarget===!0,Re=Q.length>1;if(Re||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=y.version,o.memory.textures++),K){O.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[ce]=[];for(let Ee=0;Ee<y.mipmaps.length;Ee++)O.__webglFramebuffer[ce][Ee]=i.createFramebuffer()}else O.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let ce=0;ce<y.mipmaps.length;ce++)O.__webglFramebuffer[ce]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Re)for(let ce=0,Ee=Q.length;ce<Ee;ce++){let Ae=n.get(Q[ce]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ye(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){let Ee=Q[ce];O.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ce]);let Ae=r.convert(Ee.format,Ee.colorSpace),oe=r.convert(Ee.type),me=b(Ee.internalFormat,Ae,oe,Ee.colorSpace,A.isXRRenderTarget===!0),ze=et(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,me,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,O.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),J(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Te(i.TEXTURE_CUBE_MAP,y);for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ee=0;Ee<y.mipmaps.length;Ee++)ge(O.__webglFramebuffer[ce][Ee],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ee);else ge(O.__webglFramebuffer[ce],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ce=0,Ee=Q.length;ce<Ee;ce++){let Ae=Q[ce],oe=n.get(Ae),me=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(me=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,oe.__webglTexture),Te(me,Ae),ge(O.__webglFramebuffer,A,Ae,i.COLOR_ATTACHMENT0+ce,me,0),m(Ae)&&p(me)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ce=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,W.__webglTexture),Te(ce,y),y.mipmaps&&y.mipmaps.length>0)for(let Ee=0;Ee<y.mipmaps.length;Ee++)ge(O.__webglFramebuffer[Ee],A,y,i.COLOR_ATTACHMENT0,ce,Ee);else ge(O.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,ce,0);m(y)&&p(ce),t.unbindTexture()}A.depthBuffer&&V(A)}function qe(A){let y=A.textures;for(let O=0,W=y.length;O<W;O++){let Q=y[O];if(m(Q)){let K=M(A),Re=n.get(Q).__webglTexture;t.bindTexture(K,Re),p(K),t.unbindTexture()}}}let Ne=[],Le=[];function _e(A){if(A.samples>0){if(ye(A)===!1){let y=A.textures,O=A.width,W=A.height,Q=i.COLOR_BUFFER_BIT,K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(A),ce=y.length>1;if(ce)for(let Ae=0;Ae<y.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let Ee=A.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ae=0;Ae<y.length;Ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ae]);let oe=n.get(y[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,O,W,0,0,O,W,Q,i.NEAREST),l===!0&&(Ne.length=0,Le.length=0,Ne.push(i.COLOR_ATTACHMENT0+Ae),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ne.push(K),Le.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Ae=0;Ae<y.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ae]);let oe=n.get(y[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function et(A){return Math.min(s.maxSamples,A.samples)}function ye(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Fe(A){let y=o.render.frame;u.get(A)!==y&&(u.set(A,y),A.update())}function xt(A,y){let O=A.colorSpace,W=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Bt&&O!==Ci&&(Qe.getTransfer(O)===ot?(W!==gn||Q!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function ht(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=Y,this.setTexture2DArray=X,this.setTexture3D=ie,this.setTextureCube=G,this.rebindTextures=ne,this.setupRenderTarget=R,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ye}function mv(i,e){function t(n,s=Ci){let r,o=Qe.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===du)return i.BYTE;if(n===fu)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Mr)return i.HALF_FLOAT;if(n===gu)return i.ALPHA;if(n===xu)return i.RGB;if(n===gn)return i.RGBA;if(n===ar)return i.DEPTH_COMPONENT;if(n===wr)return i.DEPTH_STENCIL;if(n===uc)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===_u)return i.RG;if(n===dc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===Po||n===Lo||n===Do||n===No)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===yc||n===vc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===yc)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bc||n===Mc||n===Sc||n===wc||n===Tc||n===Ec||n===Ac||n===Cc||n===Rc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uc||n===Fc||n===Oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uc)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===kc||n===zc||n===Hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,Hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vn({vertexShader:gv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new bo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Hu,p={},M=t.getContextAttributes(),b=null,_=null,T=[],v=[],C=new Ke,I=null,S=new Dt;S.viewport=new nt;let w=new Dt;w.viewport=new nt;let P=[S,w],U=new Ka,B=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Z=T[H];return Z===void 0&&(Z=new hr,T[H]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(H){let Z=T[H];return Z===void 0&&(Z=new hr,T[H]=Z),Z.getGripSpace()},this.getHand=function(H){let Z=T[H];return Z===void 0&&(Z=new hr,T[H]=Z),Z.getHandSpace()};function Y(H){let Z=v.indexOf(H.inputSource);if(Z===-1)return;let ge=T[Z];ge!==void 0&&(ge.update(H.inputSource,H.frame,c||o),ge.dispatchEvent({type:H.type,data:H.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ie);for(let H=0;H<T.length;H++){let Z=v[H];Z!==null&&(v[H]=null,T[H].disconnect(Z))}B=null,$=null,m.reset();for(let H in p)delete p[H];e.setRenderTarget(b),f=null,d=null,h=null,s=null,_=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ie),M.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,J=null,he=null;M.depth&&(he=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=M.stencil?wr:ar,J=M.stencil?Sr:Xi);let V={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(V),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Qn(d.textureWidth,d.textureHeight,{format:gn,type:Wn,depthTexture:new _o(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Qn(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(H){for(let Z=0;Z<H.removed.length;Z++){let ge=H.removed[Z],J=v.indexOf(ge);J>=0&&(v[J]=null,T[J].disconnect(ge))}for(let Z=0;Z<H.added.length;Z++){let ge=H.added[Z],J=v.indexOf(ge);if(J===-1){for(let V=0;V<T.length;V++)if(V>=v.length){v.push(ge),J=V;break}else if(v[V]===null){v[V]=ge,J=V;break}if(J===-1)break}let he=T[J];he&&he.connect(ge)}}let G=new L,q=new L;function te(H,Z,ge){G.setFromMatrixPosition(Z.matrixWorld),q.setFromMatrixPosition(ge.matrixWorld);let J=G.distanceTo(q),he=Z.projectionMatrix.elements,V=ge.projectionMatrix.elements,ne=he[14]/(he[10]-1),R=he[14]/(he[10]+1),qe=(he[9]+1)/he[5],Ne=(he[9]-1)/he[5],Le=(he[8]-1)/he[0],_e=(V[8]+1)/V[0],et=ne*Le,ye=ne*_e,Fe=J/(-Le+_e),xt=Fe*-Le;if(Z.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(xt),H.translateZ(Fe),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),he[10]===-1)H.projectionMatrix.copy(Z.projectionMatrix),H.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let ht=ne+Fe,A=R+Fe,y=et-xt,O=ye+(J-xt),W=qe*R/A*ht,Q=Ne*R/A*ht;H.projectionMatrix.makePerspective(y,O,W,Q,ht,A),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function ue(H,Z){Z===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Z.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Z=H.near,ge=H.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),U.near=w.near=S.near=Z,U.far=w.far=S.far=ge,(B!==U.near||$!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,$=U.far),U.layers.mask=H.layers.mask|6,S.layers.mask=U.layers.mask&3,w.layers.mask=U.layers.mask&5;let J=H.parent,he=U.cameras;ue(U,J);for(let V=0;V<he.length;V++)ue(he[V],J);he.length===2?te(U,S,w):U.projectionMatrix.copy(S.projectionMatrix),Te(H,U,J)};function Te(H,Z,ge){ge===null?H.matrix.copy(Z.matrixWorld):(H.matrix.copy(ge.matrixWorld),H.matrix.invert(),H.matrix.multiply(Z.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Z.projectionMatrix),H.projectionMatrixInverse.copy(Z.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=fs*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(H){return p[H]};let ke=null;function Ge(H,Z){if(u=Z.getViewerPose(c||o),g=Z,u!==null){let ge=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let J=!1;ge.length!==U.cameras.length&&(U.cameras.length=0,J=!0);for(let R=0;R<ge.length;R++){let qe=ge[R],Ne=null;if(f!==null)Ne=f.getViewport(qe);else{let _e=h.getViewSubImage(d,qe);Ne=_e.viewport,R===0&&(e.setRenderTargetTextures(_,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(_))}let Le=P[R];Le===void 0&&(Le=new Dt,Le.layers.enable(R),Le.viewport=new nt,P[R]=Le),Le.matrix.fromArray(qe.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(qe.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),R===0&&(U.matrix.copy(Le.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),J===!0&&U.cameras.push(Le)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let R=h.getDepthInformation(ge[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let R=0;R<ge.length;R++){let qe=ge[R].camera;if(qe){let Ne=p[qe];Ne||(Ne=new yo,p[qe]=Ne);let Le=h.getCameraImage(qe);Ne.sourceTexture=Le}}}}for(let ge=0;ge<T.length;ge++){let J=v[ge],he=T[ge];J!==null&&he!==void 0&&he.update(J,Z,c||o)}ke&&ke(H,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let Pe=new Up;Pe.setAnimationLoop(Ge),this.setAnimationLoop=function(H){ke=H},this.dispose=function(){}}},Ts=new Cn,_v=new Xe;function yv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Tu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),b=M.envMap,_=M.envMapRotation;b&&(m.envMap.value=b,Ts.copy(_),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),m.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(Ts)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let _=b.program;n.uniformBlockBinding(M,_)}function c(M,b){let _=s[M.id];_===void 0&&(g(M),_=u(M),s[M.id]=_,M.addEventListener("dispose",m));let T=b.program;n.updateUBOMapping(M,T);let v=e.render.frame;r[M.id]!==v&&(d(M),r[M.id]=v)}function u(M){let b=h();M.__bindingPointIndex=b;let _=i.createBuffer(),T=M.__size,v=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let b=s[M.id],_=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let v=0,C=_.length;v<C;v++){let I=Array.isArray(_[v])?_[v]:[_[v]];for(let S=0,w=I.length;S<w;S++){let P=I[S];if(f(P,v,S,T)===!0){let U=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],$=0;for(let Y=0;Y<B.length;Y++){let X=B[Y],ie=x(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,U+$,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,$),$+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,b,_,T){let v=M.value,C=b+"_"+_;if(T[C]===void 0)return typeof v=="number"||typeof v=="boolean"?T[C]=v:T[C]=v.clone(),!0;{let I=T[C];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return T[C]=v,!0}else if(I.equals(v)===!1)return I.copy(v),!0}return!1}function g(M){let b=M.uniforms,_=0,T=16;for(let C=0,I=b.length;C<I;C++){let S=Array.isArray(b[C])?b[C]:[b[C]];for(let w=0,P=S.length;w<P;w++){let U=S[w],B=Array.isArray(U.value)?U.value:[U.value];for(let $=0,Y=B.length;$<Y;$++){let X=B[$],ie=x(X),G=_%T,q=G%ie.boundary,te=G+q;_+=q,te!==0&&T-te<ie.storage&&(_+=T-te),U.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=ie.storage}}}let v=_%T;return v>0&&(_+=T-v),M.__size=_,M.__cache={},this}function x(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Xc=class{constructor(e={}){let{canvas:t=op(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=At;let v=0,C=0,I=null,S=-1,w=null,P=new nt,U=new nt,B=null,$=new Be(0),Y=0,X=t.width,ie=t.height,G=1,q=null,te=null,ue=new nt(0,0,X,ie),Te=new nt(0,0,X,ie),ke=!1,Ge=new mr,Pe=!1,H=!1,Z=new Xe,ge=new L,J=new nt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function ne(){return I===null?G:1}let R=n;function qe(E,N){return t.getContext(E,N)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",se,!1),R===null){let N="webgl2";if(R=qe(N,E),R===null)throw qe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ne,Le,_e,et,ye,Fe,xt,ht,A,y,O,W,Q,K,Re,ce,Ee,Ae,oe,me,ze,Ce,fe,$e;function D(){Ne=new B_(R),Ne.init(),Ce=new mv(R,Ne),Le=new P_(R,Ne,e,Ce),_e=new fv(R,Ne),Le.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),et=new H_(R),ye=new ev,Fe=new pv(R,Ne,_e,ye,Le,Ce,et),xt=new D_(_),ht=new O_(_),A=new qg(R),fe=new R_(R,A),y=new k_(R,A,et,fe),O=new G_(R,y,A,et),oe=new V_(R,Le,Fe),ce=new L_(ye),W=new Qy(_,xt,ht,Ne,Le,fe,ce),Q=new yv(_,ye),K=new nv,Re=new cv(Ne),Ae=new C_(_,xt,ht,_e,O,f,l),Ee=new hv(_,O,Le),$e=new vv(R,et,Le,_e),me=new I_(R,Ne,et),ze=new z_(R,Ne,et),et.programs=W.programs,_.capabilities=Le,_.extensions=Ne,_.properties=ye,_.renderLists=K,_.shadowMap=Ee,_.state=_e,_.info=et}D();let ae=new Vu(_,R);this.xr=ae,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=Ne.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ne.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(X,ie,!1))},this.getSize=function(E){return E.set(X,ie)},this.setSize=function(E,N,k=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,ie=N,t.width=Math.floor(E*G),t.height=Math.floor(N*G),k===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(X*G,ie*G).floor()},this.setDrawingBufferSize=function(E,N,k){X=E,ie=N,G=k,t.width=Math.floor(E*k),t.height=Math.floor(N*k),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(ue)},this.setViewport=function(E,N,k,z){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,N,k,z),_e.viewport(P.copy(ue).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Te)},this.setScissor=function(E,N,k,z){E.isVector4?Te.set(E.x,E.y,E.z,E.w):Te.set(E,N,k,z),_e.scissor(U.copy(Te).multiplyScalar(G).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(E){_e.setScissorTest(ke=E)},this.setOpaqueSort=function(E){q=E},this.setTransparentSort=function(E){te=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,k=!0){let z=0;if(E){let F=!1;if(I!==null){let re=I.texture.format;F=re===fc||re===dc||re===hc}if(F){let re=I.texture.type,pe=re===Wn||re===Xi||re===br||re===Sr||re===cc||re===lc,Se=Ae.getClearColor(),ve=Ae.getClearAlpha(),Oe=Se.r,He=Se.g,De=Se.b;pe?(g[0]=Oe,g[1]=He,g[2]=De,g[3]=ve,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Oe,x[1]=He,x[2]=De,x[3]=ve,R.clearBufferiv(R.COLOR,0,x))}else z|=R.COLOR_BUFFER_BIT}N&&(z|=R.DEPTH_BUFFER_BIT),k&&(z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Ae.dispose(),K.dispose(),Re.dispose(),ye.dispose(),xt.dispose(),ht.dispose(),O.dispose(),fe.dispose(),$e.dispose(),W.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",qn),ae.removeEventListener("sessionend",Uh),Ji.stop()};function le(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=et.autoReset,N=Ee.enabled,k=Ee.autoUpdate,z=Ee.needsUpdate,F=Ee.type;D(),et.autoReset=E,Ee.enabled=N,Ee.autoUpdate=k,Ee.needsUpdate=z,Ee.type=F}function se(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function j(E){let N=E.target;N.removeEventListener("dispose",j),we(N)}function we(E){Ve(E),ye.remove(E)}function Ve(E){let N=ye.get(E).programs;N!==void 0&&(N.forEach(function(k){W.releaseProgram(k)}),E.isShaderMaterial&&W.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,k,z,F,re){N===null&&(N=he);let pe=F.isMesh&&F.matrixWorld.determinant()<0,Se=am(E,N,k,z,F);_e.setMaterial(z,pe);let ve=k.index,Oe=1;if(z.wireframe===!0){if(ve=y.getWireframeAttribute(k),ve===void 0)return;Oe=2}let He=k.drawRange,De=k.attributes.position,je=He.start*Oe,at=(He.start+He.count)*Oe;re!==null&&(je=Math.max(je,re.start*Oe),at=Math.min(at,(re.start+re.count)*Oe)),ve!==null?(je=Math.max(je,0),at=Math.min(at,ve.count)):De!=null&&(je=Math.max(je,0),at=Math.min(at,De.count));let Mt=at-je;if(Mt<0||Mt===1/0)return;fe.setup(F,z,Se,k,ve);let pt,ct=me;if(ve!==null&&(pt=A.get(ve),ct=ze,ct.setIndex(pt)),F.isMesh)z.wireframe===!0?(_e.setLineWidth(z.wireframeLinewidth*ne()),ct.setMode(R.LINES)):ct.setMode(R.TRIANGLES);else if(F.isLine){let Ue=z.linewidth;Ue===void 0&&(Ue=1),_e.setLineWidth(Ue*ne()),F.isLineSegments?ct.setMode(R.LINES):F.isLineLoop?ct.setMode(R.LINE_LOOP):ct.setMode(R.LINE_STRIP)}else F.isPoints?ct.setMode(R.POINTS):F.isSprite&&ct.setMode(R.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))ct.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ue=F._multiDrawStarts,yt=F._multiDrawCounts,tt=F._multiDrawCount,ln=ve?A.get(ve).bytesPerElement:1,Is=ye.get(z).currentProgram.getUniforms();for(let un=0;un<tt;un++)Is.setValue(R,"_gl_DrawID",un),ct.render(Ue[un]/ln,yt[un])}else if(F.isInstancedMesh)ct.renderInstances(je,Mt,F.count);else if(k.isInstancedBufferGeometry){let Ue=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,yt=Math.min(k.instanceCount,Ue);ct.renderInstances(je,Mt,yt)}else ct.render(je,Mt)};function dt(E,N,k){E.transparent===!0&&E.side===cn&&E.forceSinglePass===!1?(E.side=kt,E.needsUpdate=!0,$o(E,N,k),E.side=zn,E.needsUpdate=!0,$o(E,N,k),E.side=cn):$o(E,N,k)}this.compile=function(E,N,k=null){k===null&&(k=E),p=Re.get(k),p.init(N),b.push(p),k.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==k&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let z=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let re=F.material;if(re)if(Array.isArray(re))for(let pe=0;pe<re.length;pe++){let Se=re[pe];dt(Se,k,F),z.add(Se)}else dt(re,k,F),z.add(re)}),p=b.pop(),z},this.compileAsync=function(E,N,k=null){let z=this.compile(E,N,k);return new Promise(F=>{function re(){if(z.forEach(function(pe){ye.get(pe).currentProgram.isReady()&&z.delete(pe)}),z.size===0){F(E);return}setTimeout(re,10)}Ne.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let it=null;function hi(E){it&&it(E)}function qn(){Ji.stop()}function Uh(){Ji.start()}let Ji=new Up;Ji.setAnimationLoop(hi),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(E){it=E,ae.setAnimationLoop(E),E===null?Ji.stop():Ji.start()},ae.addEventListener("sessionstart",qn),ae.addEventListener("sessionend",Uh),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(N),N=ae.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,N,I),p=Re.get(E,b.length),p.init(N),b.push(p),Z.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Ge.setFromProjectionMatrix(Z,Bn,N.reversedDepth),H=this.localClippingEnabled,Pe=ce.init(this.clippingPlanes,H),m=K.get(E,M.length),m.init(),M.push(m),ae.enabled===!0&&ae.isPresenting===!0){let re=_.xr.getDepthSensingMesh();re!==null&&il(re,N,-1/0,_.sortObjects)}il(E,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(q,te),V=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,V&&Ae.addToRenderList(m,E),this.info.render.frame++,Pe===!0&&ce.beginShadows();let k=p.state.shadowsArray;Ee.render(k,E,N),Pe===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){let re=N.cameras;if(F.length>0)for(let pe=0,Se=re.length;pe<Se;pe++){let ve=re[pe];Oh(z,F,E,ve)}V&&Ae.render(E);for(let pe=0,Se=re.length;pe<Se;pe++){let ve=re[pe];Fh(m,E,ve,ve.viewport)}}else F.length>0&&Oh(z,F,E,N),V&&Ae.render(E),Fh(m,E,N);I!==null&&C===0&&(Fe.updateMultisampleRenderTarget(I),Fe.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(_,E,N),fe.resetDefaultState(),S=-1,w=null,b.pop(),b.length>0?(p=b[b.length-1],Pe===!0&&ce.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function il(E,N,k,z){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)k=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ge.intersectsSprite(E)){z&&J.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Z);let pe=O.update(E),Se=E.material;Se.visible&&m.push(E,pe,Se,k,J.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ge.intersectsObject(E))){let pe=O.update(E),Se=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),J.copy(E.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),J.copy(pe.boundingSphere.center)),J.applyMatrix4(E.matrixWorld).applyMatrix4(Z)),Array.isArray(Se)){let ve=pe.groups;for(let Oe=0,He=ve.length;Oe<He;Oe++){let De=ve[Oe],je=Se[De.materialIndex];je&&je.visible&&m.push(E,pe,je,k,J.z,De)}}else Se.visible&&m.push(E,pe,Se,k,J.z,null)}}let re=E.children;for(let pe=0,Se=re.length;pe<Se;pe++)il(re[pe],N,k,z)}function Fh(E,N,k,z){let F=E.opaque,re=E.transmissive,pe=E.transparent;p.setupLightsView(k),Pe===!0&&ce.setGlobalState(_.clippingPlanes,k),z&&_e.viewport(P.copy(z)),F.length>0&&Wo(F,N,k),re.length>0&&Wo(re,N,k),pe.length>0&&Wo(pe,N,k),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Oh(E,N,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new Qn(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?Mr:Wn,minFilter:Gn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let re=p.state.transmissionRenderTarget[z.id],pe=z.viewport||P;re.setSize(pe.z*_.transmissionResolutionScale,pe.w*_.transmissionResolutionScale);let Se=_.getRenderTarget(),ve=_.getActiveCubeFace(),Oe=_.getActiveMipmapLevel();_.setRenderTarget(re),_.getClearColor($),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),V&&Ae.render(k);let He=_.toneMapping;_.toneMapping=Ai;let De=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),Pe===!0&&ce.setGlobalState(_.clippingPlanes,z),Wo(E,k,z),Fe.updateMultisampleRenderTarget(re),Fe.updateRenderTargetMipmap(re),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let at=0,Mt=N.length;at<Mt;at++){let pt=N[at],ct=pt.object,Ue=pt.geometry,yt=pt.material,tt=pt.group;if(yt.side===cn&&ct.layers.test(z.layers)){let ln=yt.side;yt.side=kt,yt.needsUpdate=!0,Bh(ct,k,z,Ue,yt,tt),yt.side=ln,yt.needsUpdate=!0,je=!0}}je===!0&&(Fe.updateMultisampleRenderTarget(re),Fe.updateRenderTargetMipmap(re))}_.setRenderTarget(Se,ve,Oe),_.setClearColor($,Y),De!==void 0&&(z.viewport=De),_.toneMapping=He}function Wo(E,N,k){let z=N.isScene===!0?N.overrideMaterial:null;for(let F=0,re=E.length;F<re;F++){let pe=E[F],Se=pe.object,ve=pe.geometry,Oe=pe.group,He=pe.material;He.allowOverride===!0&&z!==null&&(He=z),Se.layers.test(k.layers)&&Bh(Se,N,k,ve,He,Oe)}}function Bh(E,N,k,z,F,re){E.onBeforeRender(_,N,k,z,F,re),E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(_,N,k,z,E,re),F.transparent===!0&&F.side===cn&&F.forceSinglePass===!1?(F.side=kt,F.needsUpdate=!0,_.renderBufferDirect(k,N,z,F,E,re),F.side=zn,F.needsUpdate=!0,_.renderBufferDirect(k,N,z,F,E,re),F.side=cn):_.renderBufferDirect(k,N,z,F,E,re),E.onAfterRender(_,N,k,z,F,re)}function $o(E,N,k){N.isScene!==!0&&(N=he);let z=ye.get(E),F=p.state.lights,re=p.state.shadowsArray,pe=F.state.version,Se=W.getParameters(E,F.state,re,N,k),ve=W.getProgramCacheKey(Se),Oe=z.programs;z.environment=E.isMeshStandardMaterial?N.environment:null,z.fog=N.fog,z.envMap=(E.isMeshStandardMaterial?ht:xt).get(E.envMap||z.environment),z.envMapRotation=z.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Oe===void 0&&(E.addEventListener("dispose",j),Oe=new Map,z.programs=Oe);let He=Oe.get(ve);if(He!==void 0){if(z.currentProgram===He&&z.lightsStateVersion===pe)return zh(E,Se),He}else Se.uniforms=W.getUniforms(E),E.onBeforeCompile(Se,_),He=W.acquireProgram(Se,ve),Oe.set(ve,He),z.uniforms=Se.uniforms;let De=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(De.clippingPlanes=ce.uniform),zh(E,Se),z.needsLights=lm(E),z.lightsStateVersion=pe,z.needsLights&&(De.ambientLightColor.value=F.state.ambient,De.lightProbe.value=F.state.probe,De.directionalLights.value=F.state.directional,De.directionalLightShadows.value=F.state.directionalShadow,De.spotLights.value=F.state.spot,De.spotLightShadows.value=F.state.spotShadow,De.rectAreaLights.value=F.state.rectArea,De.ltc_1.value=F.state.rectAreaLTC1,De.ltc_2.value=F.state.rectAreaLTC2,De.pointLights.value=F.state.point,De.pointLightShadows.value=F.state.pointShadow,De.hemisphereLights.value=F.state.hemi,De.directionalShadowMap.value=F.state.directionalShadowMap,De.directionalShadowMatrix.value=F.state.directionalShadowMatrix,De.spotShadowMap.value=F.state.spotShadowMap,De.spotLightMatrix.value=F.state.spotLightMatrix,De.spotLightMap.value=F.state.spotLightMap,De.pointShadowMap.value=F.state.pointShadowMap,De.pointShadowMatrix.value=F.state.pointShadowMatrix),z.currentProgram=He,z.uniformsList=null,He}function kh(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=Cr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function zh(E,N){let k=ye.get(E);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function am(E,N,k,z,F){N.isScene!==!0&&(N=he),Fe.resetTextureUnits();let re=N.fog,pe=z.isMeshStandardMaterial?N.environment:null,Se=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Bt,ve=(z.isMeshStandardMaterial?ht:xt).get(z.envMap||pe),Oe=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,He=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),De=!!k.morphAttributes.position,je=!!k.morphAttributes.normal,at=!!k.morphAttributes.color,Mt=Ai;z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Mt=_.toneMapping);let pt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ct=pt!==void 0?pt.length:0,Ue=ye.get(z),yt=p.state.lights;if(Pe===!0&&(H===!0||E!==w)){let Kt=E===w&&z.id===S;ce.setState(z,E,Kt)}let tt=!1;z.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==yt.state.version||Ue.outputColorSpace!==Se||F.isBatchedMesh&&Ue.batching===!1||!F.isBatchedMesh&&Ue.batching===!0||F.isBatchedMesh&&Ue.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ue.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ue.instancing===!1||!F.isInstancedMesh&&Ue.instancing===!0||F.isSkinnedMesh&&Ue.skinning===!1||!F.isSkinnedMesh&&Ue.skinning===!0||F.isInstancedMesh&&Ue.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ue.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ue.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ue.instancingMorph===!1&&F.morphTexture!==null||Ue.envMap!==ve||z.fog===!0&&Ue.fog!==re||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ce.numPlanes||Ue.numIntersection!==ce.numIntersection)||Ue.vertexAlphas!==Oe||Ue.vertexTangents!==He||Ue.morphTargets!==De||Ue.morphNormals!==je||Ue.morphColors!==at||Ue.toneMapping!==Mt||Ue.morphTargetsCount!==ct)&&(tt=!0):(tt=!0,Ue.__version=z.version);let ln=Ue.currentProgram;tt===!0&&(ln=$o(z,N,F));let Is=!1,un=!1,Or=!1,vt=ln.getUniforms(),bn=Ue.uniforms;if(_e.useProgram(ln.program)&&(Is=!0,un=!0,Or=!0),z.id!==S&&(S=z.id,un=!0),Is||w!==E){_e.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),vt.setValue(R,"projectionMatrix",E.projectionMatrix),vt.setValue(R,"viewMatrix",E.matrixWorldInverse);let tn=vt.map.cameraPosition;tn!==void 0&&tn.setValue(R,ge.setFromMatrixPosition(E.matrixWorld)),Le.logarithmicDepthBuffer&&vt.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&vt.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,un=!0,Or=!0)}if(F.isSkinnedMesh){vt.setOptional(R,F,"bindMatrix"),vt.setOptional(R,F,"bindMatrixInverse");let Kt=F.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),vt.setValue(R,"boneTexture",Kt.boneTexture,Fe))}F.isBatchedMesh&&(vt.setOptional(R,F,"batchingTexture"),vt.setValue(R,"batchingTexture",F._matricesTexture,Fe),vt.setOptional(R,F,"batchingIdTexture"),vt.setValue(R,"batchingIdTexture",F._indirectTexture,Fe),vt.setOptional(R,F,"batchingColorTexture"),F._colorsTexture!==null&&vt.setValue(R,"batchingColorTexture",F._colorsTexture,Fe));let Mn=k.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&oe.update(F,k,ln),(un||Ue.receiveShadow!==F.receiveShadow)&&(Ue.receiveShadow=F.receiveShadow,vt.setValue(R,"receiveShadow",F.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(bn.envMap.value=ve,bn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&N.environment!==null&&(bn.envMapIntensity.value=N.environmentIntensity),un&&(vt.setValue(R,"toneMappingExposure",_.toneMappingExposure),Ue.needsLights&&cm(bn,Or),re&&z.fog===!0&&Q.refreshFogUniforms(bn,re),Q.refreshMaterialUniforms(bn,z,G,ie,p.state.transmissionRenderTarget[E.id]),Cr.upload(R,kh(Ue),bn,Fe)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Cr.upload(R,kh(Ue),bn,Fe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&vt.setValue(R,"center",F.center),vt.setValue(R,"modelViewMatrix",F.modelViewMatrix),vt.setValue(R,"normalMatrix",F.normalMatrix),vt.setValue(R,"modelMatrix",F.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Kt=z.uniformsGroups;for(let tn=0,sl=Kt.length;tn<sl;tn++){let ji=Kt[tn];$e.update(ji,ln),$e.bind(ji,ln)}}return ln}function cm(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function lm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,N,k){let z=ye.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),ye.get(E.texture).__webglTexture=N,ye.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:k,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let k=ye.get(E);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0};let um=R.createFramebuffer();this.setRenderTarget=function(E,N=0,k=0){I=E,v=N,C=k;let z=!0,F=null,re=!1,pe=!1;if(E){let ve=ye.get(E);if(ve.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(R.FRAMEBUFFER,null),z=!1;else if(ve.__webglFramebuffer===void 0)Fe.setupRenderTarget(E);else if(ve.__hasExternalTextures)Fe.rebindTextures(E,ye.get(E.texture).__webglTexture,ye.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let De=E.depthTexture;if(ve.__boundDepthTexture!==De){if(De!==null&&ye.has(De)&&(E.width!==De.image.width||E.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(E)}}let Oe=E.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(pe=!0);let He=ye.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[N])?F=He[N][k]:F=He[N],re=!0):E.samples>0&&Fe.useMultisampledRTT(E)===!1?F=ye.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?F=He[k]:F=He,P.copy(E.viewport),U.copy(E.scissor),B=E.scissorTest}else P.copy(ue).multiplyScalar(G).floor(),U.copy(Te).multiplyScalar(G).floor(),B=ke;if(k!==0&&(F=um),_e.bindFramebuffer(R.FRAMEBUFFER,F)&&z&&_e.drawBuffers(E,F),_e.viewport(P),_e.scissor(U),_e.setScissorTest(B),re){let ve=ye.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,ve.__webglTexture,k)}else if(pe){let ve=N;for(let Oe=0;Oe<E.textures.length;Oe++){let He=ye.get(E.textures[Oe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Oe,He.__webglTexture,k,ve)}}else if(E!==null&&k!==0){let ve=ye.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ve.__webglTexture,k)}S=-1},this.readRenderTargetPixels=function(E,N,k,z,F,re,pe,Se=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve){_e.bindFramebuffer(R.FRAMEBUFFER,ve);try{let Oe=E.textures[Se],He=Oe.format,De=Oe.type;if(!Le.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-z&&k>=0&&k<=E.height-F&&(E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Se),R.readPixels(N,k,z,F,Ce.convert(He),Ce.convert(De),re))}finally{let Oe=I!==null?ye.get(I).__webglFramebuffer:null;_e.bindFramebuffer(R.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(E,N,k,z,F,re,pe,Se=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve)if(N>=0&&N<=E.width-z&&k>=0&&k<=E.height-F){_e.bindFramebuffer(R.FRAMEBUFFER,ve);let Oe=E.textures[Se],He=Oe.format,De=Oe.type;if(!Le.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,je),R.bufferData(R.PIXEL_PACK_BUFFER,re.byteLength,R.STREAM_READ),E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Se),R.readPixels(N,k,z,F,Ce.convert(He),Ce.convert(De),0);let at=I!==null?ye.get(I).__webglFramebuffer:null;_e.bindFramebuffer(R.FRAMEBUFFER,at);let Mt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ap(R,Mt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,je),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,re),R.deleteBuffer(je),R.deleteSync(Mt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,k=0){let z=Math.pow(2,-k),F=Math.floor(E.image.width*z),re=Math.floor(E.image.height*z),pe=N!==null?N.x:0,Se=N!==null?N.y:0;Fe.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,k,0,0,pe,Se,F,re),_e.unbindTexture()};let hm=R.createFramebuffer(),dm=R.createFramebuffer();this.copyTextureToTexture=function(E,N,k=null,z=null,F=0,re=null){re===null&&(F!==0?(lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=F,F=0):re=0);let pe,Se,ve,Oe,He,De,je,at,Mt,pt=E.isCompressedTexture?E.mipmaps[re]:E.image;if(k!==null)pe=k.max.x-k.min.x,Se=k.max.y-k.min.y,ve=k.isBox3?k.max.z-k.min.z:1,Oe=k.min.x,He=k.min.y,De=k.isBox3?k.min.z:0;else{let Mn=Math.pow(2,-F);pe=Math.floor(pt.width*Mn),Se=Math.floor(pt.height*Mn),E.isDataArrayTexture?ve=pt.depth:E.isData3DTexture?ve=Math.floor(pt.depth*Mn):ve=1,Oe=0,He=0,De=0}z!==null?(je=z.x,at=z.y,Mt=z.z):(je=0,at=0,Mt=0);let ct=Ce.convert(N.format),Ue=Ce.convert(N.type),yt;N.isData3DTexture?(Fe.setTexture3D(N,0),yt=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Fe.setTexture2DArray(N,0),yt=R.TEXTURE_2D_ARRAY):(Fe.setTexture2D(N,0),yt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);let tt=R.getParameter(R.UNPACK_ROW_LENGTH),ln=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Is=R.getParameter(R.UNPACK_SKIP_PIXELS),un=R.getParameter(R.UNPACK_SKIP_ROWS),Or=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,pt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,pt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Oe),R.pixelStorei(R.UNPACK_SKIP_ROWS,He),R.pixelStorei(R.UNPACK_SKIP_IMAGES,De);let vt=E.isDataArrayTexture||E.isData3DTexture,bn=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let Mn=ye.get(E),Kt=ye.get(N),tn=ye.get(Mn.__renderTarget),sl=ye.get(Kt.__renderTarget);_e.bindFramebuffer(R.READ_FRAMEBUFFER,tn.__webglFramebuffer),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,sl.__webglFramebuffer);for(let ji=0;ji<ve;ji++)vt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ye.get(E).__webglTexture,F,De+ji),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ye.get(N).__webglTexture,re,Mt+ji)),R.blitFramebuffer(Oe,He,pe,Se,je,at,pe,Se,R.DEPTH_BUFFER_BIT,R.NEAREST);_e.bindFramebuffer(R.READ_FRAMEBUFFER,null),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||ye.has(E)){let Mn=ye.get(E),Kt=ye.get(N);_e.bindFramebuffer(R.READ_FRAMEBUFFER,hm),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,dm);for(let tn=0;tn<ve;tn++)vt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Mn.__webglTexture,F,De+tn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Mn.__webglTexture,F),bn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Kt.__webglTexture,re,Mt+tn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Kt.__webglTexture,re),F!==0?R.blitFramebuffer(Oe,He,pe,Se,je,at,pe,Se,R.COLOR_BUFFER_BIT,R.NEAREST):bn?R.copyTexSubImage3D(yt,re,je,at,Mt+tn,Oe,He,pe,Se):R.copyTexSubImage2D(yt,re,je,at,Oe,He,pe,Se);_e.bindFramebuffer(R.READ_FRAMEBUFFER,null),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else bn?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(yt,re,je,at,Mt,pe,Se,ve,ct,Ue,pt.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(yt,re,je,at,Mt,pe,Se,ve,ct,pt.data):R.texSubImage3D(yt,re,je,at,Mt,pe,Se,ve,ct,Ue,pt):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,re,je,at,pe,Se,ct,Ue,pt.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,re,je,at,pt.width,pt.height,ct,pt.data):R.texSubImage2D(R.TEXTURE_2D,re,je,at,pe,Se,ct,Ue,pt);R.pixelStorei(R.UNPACK_ROW_LENGTH,tt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ln),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Is),R.pixelStorei(R.UNPACK_SKIP_ROWS,un),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Or),re===0&&N.generateMipmaps&&R.generateMipmap(yt),_e.unbindTexture()},this.initRenderTarget=function(E){ye.get(E).__webglFramebuffer===void 0&&Fe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Fe.setTextureCube(E,0):E.isData3DTexture?Fe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Fe.setTexture2DArray(E,0):Fe.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){v=0,C=0,I=null,_e.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Oo=new L;function In(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Oo.copy(e),Oo[n]=0,Oo.normalize();let c=.5*o/(o+a),u=1-Oo.angleTo(i)/l;return Math.sign(Oo[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Yc=class i extends ei{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,u=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,x=new L,m=.5/o;for(let p=0,M=0;p<h.length;p+=3,M+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[M+0]=In(x,c,"z","y",r,n),f[M+1]=1-In(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[M+0]=1-In(x,c,"z","y",r,n),f[M+1]=1-In(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[M+0]=1-In(x,c,"x","z",r,e),f[M+1]=In(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[M+0]=1-In(x,c,"x","z",r,e),f[M+1]=1-In(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[M+0]=1-In(x,c,"x","y",r,e),f[M+1]=1-In(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[M+0]=In(x,c,"x","y",r,e),f[M+1]=1-In(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Kc=class extends ms{constructor(){super();let e=new ei;e.deleteAttribute("uv");let t=new mn({side:kt}),n=new mn,s=new _s(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ut(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new gs(e,n,6),a=new gt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ut(e,Pr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ut(e,Pr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new ut(e,Pr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new ut(e,Pr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new ut(e,Pr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ut(e,Pr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Pr(i){return new So({color:0,emissive:16777215,emissiveIntensity:i})}function Wu(i,e){if(e===yu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Tr||e===Uo){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Tr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Zc=class extends si{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ju(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ti.extractUrlBase(e);o=Ti.resolveURL(c,this.path)}else o=Ti.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new _r(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Wp){try{o[Je.KHR_BINARY_GLTF]=new dh(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new yh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Je.KHR_MATERIALS_UNLIT:o[h]=new Ku;break;case Je.KHR_DRACO_MESH_COMPRESSION:o[h]=new fh(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:o[h]=new ph;break;case Je.KHR_MESH_QUANTIZATION:o[h]=new mh;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Mv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Yu=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Be(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Bt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ys(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new _s(u),c.distance=h;break;case"spot":c=new Co(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Ku=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return Hn}extendParams(e,t,n){let s=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Bt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ju=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ke(a,a)}return Promise.all(r)}},ju=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Qu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},eh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Bt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,At)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},th=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},nh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(a[0],a[1],a[2],Bt),Promise.all(r)}},ih=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},sh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(a[0],a[1],a[2],Bt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,At)),Promise.all(r)}},rh=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},oh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:on}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ah=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ch=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},lh=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},uh=class{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},hh=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Pn.TRIANGLES&&c.mode!==Pn.TRIANGLE_STRIP&&c.mode!==Pn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let x=new Xe,m=new L,p=new jt,M=new L(1,1,1),b=new gs(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&M.fromBufferAttribute(l.SCALE,_),b.setMatrixAt(_,x.compose(m,p,M));for(let _ in l)if(_==="_COLOR_0"){let T=l[_];b.instanceColor=new $i(T.array,T.itemSize,T.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);gt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),f.push(b)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Wp="glTF",Bo=12,zp={JSON:1313821514,BIN:5130562},dh=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Bo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Bo,r=new DataView(e,Bo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===zp.JSON){let c=new Uint8Array(e,Bo+o,a);this.content=n.decode(c)}else if(l===zp.BIN){let c=Bo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=xh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=xh[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Lr[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(f)},a,c,Bt,d)})})}},ph=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},mh=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},Jc=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,M=1-m,b=p-d+h;for(let _=0;_!==a;_++){let T=o[x+_+a],v=o[x+_+l]*u,C=o[g+_+a],I=o[g+_]*u;r[_]=M*T+b*v+m*C+p*I}return r}},Sv=new jt,gh=class extends Jc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Sv.fromArray(r).normalize().toArray(r),r}},Pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Lr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hp={9728:Ot,9729:Jt,9984:oc,9985:vr,9986:Ms,9987:Gn},Vp={33071:Jn,33648:or,10497:Wi},$u={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wv={CUBICSPLINE:void 0,LINEAR:ds,STEP:hs},Xu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Tv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new mn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zn})),i.DefaultMaterial}function Cs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ai(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ev(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Av(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Cv(i){let e,t=i.extensions&&i.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qu(t.attributes):e=i.indices+":"+qu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+qu(i.targets[n]);return e}function qu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function _h(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Rv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Iv=new Xe,yh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Mv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Eo(this.options.manager):this.textureLoader=new Ro(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _r(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Cs(r,a,s),ai(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ti.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=$u[s.type],a=Lr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Tt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=$u[s.type],c=Lr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(f&&f!==h){let p=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(M);b||(x=new c(a,p*f,s.count*f/u),b=new dr(x,f/u),t.cache.add(M,b)),m=new fr(b,l,d%f/u,g)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),m=new Tt(x,l,g);if(s.sparse!==void 0){let p=$u.SCALAR,M=Lr[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,T=new M(o[1],b,s.sparse.count*p),v=new c(o[2],_,s.sparse.count*l);a!==null&&(m=new Tt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,I=T.length;C<I;C++){let S=T[C];if(m.setX(S,v[C*l]),l>=2&&m.setY(S,v[C*l+1]),l>=3&&m.setZ(S,v[C*l+2]),l>=4&&m.setW(S,v[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Hp[d.magFilter]||Jt,u.minFilter=Hp[d.minFilter]||Gn,u.wrapS=Vp[d.wrapS]||Wi,u.wrapT=Vp[d.wrapT]||Wi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ot&&u.minFilter!==Jt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Nt(x);m.needsUpdate=!0,d(m)}),t.load(Ti.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),ai(h,o),h.userData.mimeType=o.mimeType||Rv(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new xr,Qt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new gr,Qt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return mn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){let h=s[Je.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Bt),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,At)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=cn);let u=r.alphaMode||Xu.OPAQUE;if(u===Xu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Xu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Hn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ke(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Hn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Hn){let h=r.emissiveFactor;a.emissive=new Be().setRGB(h[0],h[1],h[2],Bt)}return r.emissiveTexture!==void 0&&o!==Hn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,At)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ai(h,r),t.associations.set(h,{materials:e}),r.extensions&&Cs(s,h,r),h})}createUniqueName(e){let t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Gp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Cv(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Gp(new en,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Tv(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=o[f],p,M=c[f];if(m.mode===Pn.TRIANGLES||m.mode===Pn.TRIANGLE_STRIP||m.mode===Pn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ho(x,M):new ut(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Pn.TRIANGLE_STRIP?p.geometry=Wu(p.geometry,Uo):m.mode===Pn.TRIANGLE_FAN&&(p.geometry=Wu(p.geometry,Tr));else if(m.mode===Pn.LINES)p=new mo(x,M);else if(m.mode===Pn.LINE_STRIP)p=new xs(x,M);else if(m.mode===Pn.LINE_LOOP)p=new go(x,M);else if(m.mode===Pn.POINTS)p=new xo(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Av(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ai(p,r),m.extensions&&Cs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Cs(s,h[0],r),h[0];let d=new $t;r.extensions&&Cs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Dt(Su.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new wi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Xe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new po(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let b=0,_=d.length;b<_;b++){let T=d[b],v=f[b],C=g[b],I=x[b],S=m[b];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let w=n._createAnimationTracks(T,v,C,I,S);if(w)for(let P=0;P<w.length;P++)p.push(w[P])}let M=new To(r,void 0,p);return ai(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Iv)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new pr:c.length>1?u=new $t:c.length===1?u=c[0]:u=new gt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ai(u,r),r.extensions&&Cs(n,u,r),r.matrix!==void 0){let h=new Xe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new $t;n.name&&(r.name=s.createUniqueName(n.name)),ai(r,n),n.extensions&&Cs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Qt||d instanceof Nt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];qi[r.path]===qi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(qi[r.path]){case qi.weights:c=ti;break;case qi.rotation:c=ni;break;case qi.translation:case qi.scale:c=ii;break;default:switch(n.itemSize){case 1:c=ti;break;case 2:case 3:default:c=ii;break}break}let u=s.interpolation!==void 0?wv[s.interpolation]:ds,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+qi[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=_h(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ni?gh:Jc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Pv(i,e,t){let n=e.attributes,s=new Xt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let u=_h(Lr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=_h(Lr[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new rn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Gp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=xh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Qe.workingColorSpace!==Bt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),ai(i,e),Pv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Ev(i,e.targets,t):i})}var Dr,Ri,$n,xn=2433844,Xn=12042193,Nr=16774635,$p=16745368,jc=5726939,ko=15313753;function Xp(i){i&&(Array.isArray(i)?i.forEach(e=>e?.dispose()):i.dispose())}function Lv(i){i.traverse(e=>{e.geometry?.dispose(),Xp(e.material)})}function Dv(i){let e=new $t,t=(d=0,f=0,g=0,x=e)=>{let m=new $t;return m.position.set(d,f,g),x.add(m),m};function n(d,f,g,x,m,p=e,M=.15){let b=new ut(d,new mn({color:f,roughness:.32,metalness:M}));return p.add(b),b.position.set(g,x,m),b}let s=(d,f,g,x,m,p=0,M=0,b=0,_,T)=>n(new Yc(d,f,g,5,x),m,p,M,b,_,T),r=(d,f,g,x=0,m=0,p=0,M,b)=>n(new vo(d,d,f,64),g,x,m,p,M,b),o=(...d)=>{let f=r(...d);return f.rotation.x=Math.PI/2,f},a=(d,f,g,x,m,p,M,b=Math.PI*2)=>n(new Mo(d,f,20,80,b),g,x,m,p,M);if(i===0){a(1,.119,xn,0,.2,0,e,Math.PI),a(1,.117,Xn,0,.27,0,e,Math.PI);for(let d of[-1,1]){r(.079,.68,Xn,d,.01,0);let f=t(d,-.56,0);f.rotation.z=d*.23,s(.42,1.3,1.04,.205,Xn,0,0,0,f,.62),s(.38,1.22,1,.18,xn,-d*.31,0,0,f),s(.12,.81,.62,.06,1118234,-d*.5,0,0,f),r(.09,.1,xn,0,.65,.23,f)}}else if(i===1)s(2.85,1.66,1.2,.31,15895176,0,-.31),s(2.9,.34,1.24,.14,16759725,0,.23),s(.92,.35,.64,.09,Nr,0,.01,.61),r(.45,.58,16761524,0,.62),r(.49,.12,ko,0,.88,0,e,.8),s(1.19,.67,.95,.2,6501438,0,1.27);else if(i===2)s(3.1,1.94,1.25,.25,xn),s(3.13,.47,1.28,.12,Xn,0,.72,0,e,.7),s(1,.45,.96,.08,Xn,0,1),r(.22,.22,xn,-1,1.04),r(.15,.13,16738629,1,1),o(.76,.64,1578791,.13,-.05,.84),o(.72,.11,Xn,.13,-.05,1.13),o(.69,.17,xn,.13,-.05,1.23),o(.53,.05,591896,.13,-.05,1.33),o(.39,.04,2503531,.13,-.05,1.37,e,.75),o(.11,.02,7503045,-.01,.08,1.4),s(.49,.23,.08,.04,Nr,.99,.72,.65);else if(i===3){s(2.96,1.26,.91,.42,Nr,0,.18);for(let d of[-1,1])s(.87,1.78,.92,.4,Nr,d*1.13,-.17).rotation.z=d*.36,o(.23,.22,xn,d*.47,-.18,.49),o(.18,.06,4342356,d*.47,-.18,.61);s(.6,.17,.14,.05,xn,-.99,.35,.49),s(.17,.59,.14,.05,xn,-.99,.35,.49),[$p,jc,ko,4243091].forEach((d,f)=>o(.115,.15,d,.97+.22*Math.cos(f*1.57),.35+.22*Math.sin(f*1.57),.49)),s(.75,.43,.1,.05,xn,0,.52,.45)}else if(i===4)s(1.28,3.4,.51,.24,16090428),s(1.95,2.11,.8,.45,Xn,0,0,.21,e,.65),s(1.8,1.96,.39,.19,1315361,0,0,.49),a(.65,.066,$p,0,0,.7,e,5.3),a(.46,.067,12710212,0,0,.7,e,4.6),a(.27,.069,6348287,0,0,.7,e,3.6),r(.18,.19,Xn,1,.35,.19).rotation.z=1.57;else if(i===5)for(let d of[-1,1]){let f=t(d*.42,d*.29,0);f.rotation.z=-.61,a(.55,.125,d<0?ko:Xn,0,.73,0,f),s(.31,1.47,.21,.08,d<0?ko:Xn,0,-.49,0,f,.68);for(let g=0;g<3;g++)s(.31,.19,.21,.03,d<0?ko:Xn,.14,-.61-g*.26,0,f)}else if(i===6){s(2,2.48,1.2,.54,5470565),a(.34,.084,xn,0,1.19,0,e,3.14),s(1.68,1.09,.69,.27,8296833,0,-.54,.51),s(1.43,.06,.1,.03,xn,0,-.28,.85),s(.5,.34,.1,.03,13404242,0,.61,.6);for(let d of[-1,1])s(.32,2.1,.61,.15,xn,d*.57,.01,-.6)}else r(.93,1.94,Nr,0,-.25),r(.72,.45,Nr,0,.73),r(.88,.58,jc,0,1.06),r(.94,1.21,11652863,0,-.25),s(.76,.26,.12,.04,jc,0,-.25,.94),s(.26,.76,.12,.04,jc,0,-.25,.94);e.rotation.set(.18,[-.65,-.39,-.46,.38,-.5,.35,-.48,-.37][i]||-.4,[-.16,.12,.09,-.17,-.21,.1,.09,-.18][i]||0);let l=new Xt().setFromObject(e,!0),c=l.getSize(new L),u=Math.max(c.x,c.y)||1,h=new $t;return h.add(e),e.position.sub(l.getCenter(new L)),h.scale.setScalar(3.48/u),h}var Nv=new L(0,1,0),Uv=new L(1,0,0);function vh(i,e){if(!Dr){Dr=new Xc({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),Dr.setSize(600,600,!1),Ri=new ms;let l=new Rr(Dr),c=new Kc;Ri.environment=l.fromScene(c).texture,Ri.environmentIntensity=.85,l.dispose(),c.dispose(),$n=new wi(-2,2,2,-2,.1,40),$n.position.z=10;let u=new ys(16774637,1.7);u.position.set(-4,6,5),Ri.add(u)}for(;Ri.children.length>1;){let l=Ri.children[1];Lv(l),Ri.remove(l)}let t=e||Dv(i);Ri.add(t),$n.zoom=1,$n.updateProjectionMatrix();let n=()=>Dr.render(Ri,$n),s=(l,c)=>{let u=new jt().setFromAxisAngle(Nv,l),h=new jt().setFromAxisAngle(Uv,c);t.quaternion.premultiply(u).premultiply(h).normalize(),n()},r=(l=0,c=0)=>{t.rotation.set(c,l,0),n()},o=l=>($n.zoom=Math.max(.55,Math.min(2.5,$n.zoom*l)),$n.updateProjectionMatrix(),n(),$n.zoom),a=()=>{t.quaternion.identity(),$n.zoom=1,$n.updateProjectionMatrix(),n()};return n(),{canvas:Dr.domElement,draw:r,rotate:s,zoom:o,reset:a}}async function qp(i){let{scene:e}=await new Zc().parseAsync(i,""),t=new Xt().setFromObject(e),n=t.getSize(new L),s=Math.max(n.x,n.y,n.z);if(!Number.isFinite(s)||s<=0)throw Error("\u6A21\u578B\u51E0\u4F55\u5C3A\u5BF8\u5F02\u5E38");e.position.sub(t.getCenter(new L)),e.traverse(o=>{o.isMesh&&(o.geometry.computeVertexNormals(),Xp(o.material),o.material=new mn({vertexColors:!0,roughness:1,color:12829635,envMapIntensity:.55,metalness:0,side:cn}))});let r=new $t;return r.add(e),r.scale.setScalar(3.36/s),vh(0,r)}function bh(){return typeof window<"u"&&"DeviceOrientationEvent"in window}async function Yp(){if(!bh())return"unsupported";if(typeof DeviceOrientationEvent.requestPermission=="function")try{return await DeviceOrientationEvent.requestPermission()}catch{return"denied"}return"granted"}function Kp(i,e){let t=null,n=null,s=r=>{if(e?.matches||typeof r.beta!="number"||typeof r.gamma!="number")return;t===null&&(t=r.beta,n=r.gamma);let o=Math.max(-25,Math.min(25,r.beta-t)),l=.5+Math.max(-25,Math.min(25,r.gamma-n))/50,c=.5+o/50,u=12;i.style.setProperty("--x",`${(l*100).toFixed(1)}%`),i.style.setProperty("--y",`${(c*100).toFixed(1)}%`),i.style.setProperty("--rx",`${((.5-c)*u).toFixed(2)}deg`),i.style.setProperty("--ry",`${((l-.5)*u).toFixed(2)}deg`),i.style.setProperty("--angle",`${(110+l*35).toFixed(1)}deg`)};return window.addEventListener("deviceorientation",s),()=>{window.removeEventListener("deviceorientation",s);for(let r of["rx","ry","x","y","angle"])i.style.removeProperty("--"+r)}}var Zp={prism:{bg1:"#cabffc",bg2:"#b7d8ff",bg3:"#ffffff",ink:"#23233a",line:"rgba(255,255,255,0.62)"},ice:{bg1:"#fafcff",bg2:"#a4d8fc",bg3:"#bbc5ef",ink:"#1d2b44",line:"rgba(255,255,255,0.72)"},rose:{bg1:"#ffedde",bg2:"#f9afc0",bg3:"#ffdec5",ink:"#3b1f2b",line:"rgba(255,255,255,0.65)"},gold:{bg1:"#15151d",bg2:"#39343a",bg3:"#17161b",ink:"#fff0c9",line:"rgba(244,193,116,0.5)"}};function Jp(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function Fv(i){return new Promise((e,t)=>{let n=new Image;n.crossOrigin="anonymous",n.onload=()=>e(n),n.onerror=t,n.src=i})}async function Ov(i,{artSource:e,dueThreshold:t=30}={}){let r=document.createElement("canvas");r.width=900,r.height=1320;let o=r.getContext("2d"),a=i.finish||"prism",l={...Zp[a]||Zp.prism};if(a==="prism"&&Ls[i.k]){let[q,te]=Ls[i.k].split(" ");l.bg1=`#${q}`,l.bg2=`#${te}`}let c=o.createLinearGradient(0,0,900,1320);c.addColorStop(0,a==="gold"?"#0d0c14":"#eceaf8"),c.addColorStop(1,a==="gold"?"#1e1b2c":"#f7f4fb"),o.fillStyle=c,o.fillRect(0,0,900,1320);let u=64,h=900-u*2,d=1320-u*2-48,f=o.createLinearGradient(u,u,u+h,u+d);a==="gold"?(f.addColorStop(0,"#ffd698"),f.addColorStop(.5,"#996324"),f.addColorStop(1,"#fff0ac")):(f.addColorStop(0,"#ffffff"),f.addColorStop(.3,"#b7bfef"),f.addColorStop(.6,"#fbcde6"),f.addColorStop(1,"#9ae6ec")),o.save(),o.shadowColor="rgba(20, 16, 48, 0.22)",o.shadowBlur=42,o.shadowOffsetY=18,Jp(o,u,u,h,d,46),o.fillStyle=f,o.fill(),o.restore();let g=12,x=u+g,m=u+g,p=h-g*2,M=d-g*2;o.save(),Jp(o,x,m,p,M,38),o.clip();let b=o.createLinearGradient(x,m,x+p,m+M);b.addColorStop(0,l.bg1),b.addColorStop(.62,l.bg2),b.addColorStop(1,l.bg3),o.fillStyle=b,o.fillRect(x,m,p,M);let _=o.createLinearGradient(x,m,x+p,m+M);_.addColorStop(.15,"rgba(255,255,255,0)"),_.addColorStop(.38,"rgba(255,248,187,0.34)"),_.addColorStop(.52,"rgba(162,255,255,0.28)"),_.addColorStop(.68,"rgba(255,186,226,0.24)"),_.addColorStop(.85,"rgba(255,255,255,0)"),o.fillStyle=_,o.fillRect(x,m,p,M);let T=900/2,v=m+470;o.strokeStyle=l.line,o.lineWidth=2;for(let q of[240,265,295])o.beginPath(),o.arc(T,v,q,0,Math.PI*2),o.stroke();o.fillStyle=l.ink,o.globalAlpha=.84,o.font="600 28px monospace",o.fillText(`\u2726 #${String(i.id).padStart(4,"0")}`,x+44,m+66),o.font="700 32px Arial, sans-serif";let C="mythings",I=o.measureText(C).width;o.fillText(C,x+p-44-I,m+66),o.globalAlpha=1;let S={x:x+74,y:m+130,w:p-148,h:660};try{let q=null;if(e instanceof HTMLCanvasElement?q=e:typeof e=="string"&&e&&(q=await Fv(e)),q){let te=q.naturalWidth||q.width||1,ue=q.naturalHeight||q.height||1,Te=Math.min(S.w/te,S.h/ue),ke=te*Te,Ge=ue*Te;o.save(),o.shadowColor="rgba(24, 16, 62, 0.26)",o.shadowBlur=24,o.shadowOffsetY=16,o.drawImage(q,S.x+(S.w-ke)/2,S.y+(S.h-Ge)/2,ke,Ge),o.restore()}}catch{}o.fillStyle="rgba(255,255,255,0.9)",o.font="40px Arial",o.fillText("\u2726",x+62,m+240),o.font="28px Arial",o.fillText("\u2726",x+p-92,m+640),o.fillStyle=l.ink,o.font='700 46px "Microsoft YaHei", system-ui, sans-serif';let w=String(i.name||"").slice(0,18);o.fillText(w,x+44,m+M-196),o.globalAlpha=.82,o.font='500 28px "Microsoft YaHei", system-ui, sans-serif',o.fillText(`\u{1F4CD} ${String(i.loc||"").slice(0,26)}`,x+44,m+M-142);let P=Us(i,t),U=bt(i,t),B=[`${P.badge} ${P.label}`,U.date?`${U.source==="pao"?"\u5F00\u5C01\u5230\u671F":"\u5230\u671F"} ${U.date} (${Ht(U.date)})`:""].filter(Boolean).join("  \xB7  ");o.font='500 23px "Microsoft YaHei", system-ui, sans-serif',o.fillText(B,x+44,m+M-96),o.globalAlpha=1,o.strokeStyle=l.line,o.lineWidth=2,o.beginPath(),o.moveTo(x+44,m+M-68),o.lineTo(x+p-44,m+M-68),o.stroke();let $=Math.max(0,Ds.indexOf(a));o.fillStyle=l.ink,o.globalAlpha=.86,o.font='600 24px "Microsoft YaHei", system-ui, sans-serif',o.fillText(i.cat||"\u5176\u4ED6",x+44,m+M-28);let Y=`\u2727  ${Ns[$]}  \u2727`,X=o.measureText(Y).width;o.fillText(Y,x+p-44-X,m+M-28),o.restore(),o.fillStyle=a==="gold"?"rgba(255,240,201,0.55)":"rgba(60,58,86,0.55)",o.font='500 22px system-ui, "Microsoft YaHei", sans-serif';let ie="mythings \xB7 \u6211\u7684\u5B9E\u4F53\u7269\u54C1 3D \u95EA\u5361\u6536\u85CF\u518C",G=o.measureText(ie).width;return o.fillText(ie,(900-G)/2,1286),new Promise((q,te)=>{r.toBlob(ue=>ue?q(ue):te(Error("\u6D77\u62A5\u5BFC\u51FA\u5931\u8D25")),"image/png")})}async function jp(i,e){let t=await Ov(i,e),n=`${Zo(i.name,`card-${i.id}`)}-poster.png`,s=new File([t],n,{type:"image/png"});if(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches&&typeof navigator<"u"&&navigator.canShare&&navigator.canShare({files:[s]}))try{return await navigator.share({title:i.name,text:`${i.name} \xB7 mythings \u6536\u85CF\u5361`,files:[s]}),"shared"}catch{}let o=document.createElement("a");return o.href=URL.createObjectURL(t),o.download=n,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),3e4),"downloaded"}var Ii=null;function Mh(i){let[e,t]=(Ls[i.k]||Ls[0]).split(" ");return`--c:#${e};--d:#${t}`}function Ur(i,e=!1){if(i.hasPhoto){if(i.useCut&&i.hasCut){let n=ns("cut",i.id);if(n)return n}if(!e){let n=ns("thumb",i.id);if(n)return n}let t=ns("photo",i.id);if(t)return t}return`${i.k??0}.png`}function Qc(i,{preferFull:e=!1,dueThreshold:t=30}={}){let n=i.hasPhoto?i.useCut&&i.hasCut?"photo cut":"photo":"",s=i.status||"normal",r=bt(i,t),o=s!=="used"&&s!=="archived"&&r.date&&Pt(r.date)<=r.threshold,a=Pi(s),l=s!=="normal"?`<span class="statusPill status-${s}">${a.badge} ${s==="lent"&&i.lentTo?`\u501F\u7ED9 ${ee(i.lentTo)}`:a.label}</span>`:"",c=o?r.source==="pao"?`\u5F00\u5C01\xB7${Ht(r.date)}`:Ht(r.date):"";return`<div class="art"><img alt="" class="${n}" src="${Ur(i,e)}">${l}${o?`<span class="badge">${c}</span>`:""}</div>`}function Sh(i,e,t=!1){i.onpointermove=n=>{if(e.matches||!t&&n.pointerType==="touch")return;let s=i.getBoundingClientRect(),r=Math.max(0,Math.min(1,(n.clientX-s.left)/s.width)),o=Math.max(0,Math.min(1,(n.clientY-s.top)/s.height)),a=t?9:14;for(let[l,c]of Object.entries({x:r*100+"%",y:o*100+"%",rx:(.5-o)*a+"deg",ry:(r-.5)*a+"deg",angle:110+r*35+"deg"}))i.style.setProperty("--"+l,c)},i.onpointerleave=i.onpointercancel=()=>{for(let n of["rx","ry","x","y","angle"])i.style.removeProperty("--"+n)},i.onpointerup=n=>{n.pointerType==="touch"&&i.onpointerleave()}}function Qp(i,e){let{modal:t,state:n,motion:s,openModal:r,toast:o,onEdit:a,onBind:l,onRemove:c,onMarkOpened:u}=e,h=String(i.id).padStart(4,"0"),d=n.notes.filter(q=>q.link===i.id),f=`<div class="serial"><b>\u2726</b> #${h}</div>`,g=Math.max(0,Ds.indexOf(i.finish||"prism")),x=Us(i,n.dueThreshold||30),m=x.exp,p=Pi(i.status||"normal"),M=`${x.badge} ${x.label}`;if(i.status==="lent"){let q=[i.lentTo?`\u501F\u7ED9 ${i.lentTo}`:"\u5DF2\u501F\u51FA"];i.returnBy&&q.push(`\u9884\u8BA1 ${i.returnBy} \u5F52\u8FD8`),M=`${p.badge} ${q.join(" \xB7 ")}`}let b=[["\u72B6\u6001",M],["\u5B58\u653E\u4F4D\u7F6E",i.loc],["\u5206\u7C7B",i.cat],["\u8D2D\u4E70\u65E5\u671F",i.buy||"\u672A\u586B\u5199"],["\u5305\u88C5\u5230\u671F",i.end?`${i.end} \xB7 ${Ht(i.end)}`:"\u672A\u8BBE\u7F6E"]];if(i.opened||i.paoMonths>0){let q=i.opened?`\u5DF2\u5F00\u5C01\uFF08${i.openedAt||"\u672A\u586B\u65E5\u671F"}${i.paoMonths?` \xB7 ${i.paoMonths}\u4E2A\u6708 \u2192 ${m.paoEnd}`:""}\uFF09`:`\u672A\u5F00\u5C01${i.paoMonths?`\uFF08\u5F00\u5C01\u540E\u53EF\u7528 ${i.paoMonths} \u4E2A\u6708\uFF09`:""}`;b.push(["\u5F00\u5C01\u7BA1\u7406",q])}m.date&&b.push(["\u751F\u6548\u5230\u671F",`${m.date}\uFF08${m.source==="pao"?"\u6309\u5F00\u5C01\u671F\u8F83\u65E9":"\u6309\u5305\u88C5\u671F"} \xB7 \u63D0\u9192\u65E5 ${m.remindDate}\uFF09`]),i.qty&&Number(i.qty)>1&&b.push(["\u6570\u91CF",`${i.qty}`]),i.price!==""&&i.price!=null&&b.push(["\u8D2D\u5165\u4EF7\u683C",`\xA5${i.price}`]),i.memo&&b.push(["\u5907\u6CE8",i.memo]);let _=Array.isArray(i.locHistory)?[...i.locHistory].reverse():[];r("\u6536\u85CF\u5361",`
    <div class="tilt ${i.finish||"prism"}" style="${Mh(i)}">
      <div class="turn">
        <section class="side front" aria-label="\u5361\u7247\u6B63\u9762">
          <div class="face">
            <div class="row between">${f}<span class="stamp">mythings</span></div>
            ${Qc(i,{preferFull:!0,dueThreshold:n.dueThreshold})}
            <div class="caption"><h2>${ee(i.name)}</h2><span class="loc">${Ut(6)}${ee(i.loc)}</span></div>
            <div class="row between edition"><span>${ee(i.cat)}</span><span>\u2727\u3000${Ns[g]}\u3000\u2727</span></div>
          </div>
        </section>
        <section class="side back" aria-label="\u5361\u7247\u80CC\u9762" inert>
          <div class="face">
            <div class="row between">${f}<span class="stamp">mythings</span></div>
            <div class="records">
              <h2>${ee(i.name)}</h2>
              ${b.map(([q,te])=>`<div class="field"><span>${q}</span><b>${ee(te)}</b></div>`).join("")}
              ${i.hasExtra?'<div class="extraWrap"><img id="extraPreview" alt="\u9644\u4EF6\u7167\u7247"></div>':""}
              ${_.length?`<details class="locHistoryBox">
                      <summary>\u4F4D\u7F6E\u53D8\u66F4\u5386\u53F2 \xB7 ${_.length}</summary>
                      <ul class="historyList">
                        ${_.map(q=>`<li><span>${ee(q.from)} \u2192 <b>${ee(q.to)}</b></span><small>${ee((q.at||"").slice(0,16).replace("T"," "))}</small></li>`).join("")}
                      </ul>
                    </details>`:""}
              <h4>\u5173\u8054\u5907\u5FD8 \xB7 ${d.length}</h4>
              ${d.map(q=>`<button class="task" data-note="${q.id}">${q.done?"\u2713":"\u25CB"} ${ee(q.text)}</button>`).join("")}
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
      ${bh()?'<button type="button" id="gyroToggle" class="viewerPill" aria-pressed="false" title="\u7528\u624B\u673A\u503E\u659C\u611F\u5E94\u9A71\u52A8\u956D\u5C04\u53CD\u5149">\u{1F9ED} \u9640\u87BA\u4EEA</button>':""}
      <div id="viewTools" hidden>
        <button type="button" id="zoomOut" aria-label="\u7F29\u5C0F" title="\u7F29\u5C0F">\uFF0D</button>
        <button type="button" id="zoomIn" aria-label="\u653E\u5927" title="\u653E\u5927">\uFF0B</button>
        <button type="button" id="resetView" title="\u91CD\u7F6E\u89C6\u89D2">\u91CD\u7F6E</button>
      </div>
      ${i.hasPhoto?'<div id="modelBar"><button id="build3d" disabled>\u751F\u6210 3D</button><button id="cancel3d" hidden>\u53D6\u6D88</button><button id="download3d" hidden>\u4E0B\u8F7D GLB</button></div>':""}
    </div>`),t.classList.add("viewer");let T=t.querySelector(".tilt"),v=t.querySelector(".front"),C=t.querySelector(".back"),I=t.querySelector(".hint"),S=t.querySelector("#viewTools");Sh(T,s,!0);let w=null,P=t.onclose;t.onclose=()=>{w?.(),w=null,P?.()};let U=t.querySelector("#gyroToggle");U&&(U.onclick=async()=>{if(w){w(),w=null,U.setAttribute("aria-pressed","false"),U.textContent="\u{1F9ED} \u9640\u87BA\u4EEA";return}if(await Yp()!=="granted"){o("\u672A\u83B7\u5F97\u8BBE\u5907\u9640\u87BA\u4EEA\u6743\u9650");return}w=Kp(T,s),U.setAttribute("aria-pressed","true"),U.textContent="\u{1F9ED} \u611F\u5E94\u4E2D",o("\u503E\u659C\u624B\u673A\u5373\u53EF\u4F53\u9A8C\u956D\u5C04\u5149\u6548")});let B=t.querySelector("#sharePoster");B.onclick=async()=>{B.disabled=!0,B.textContent="\u751F\u6210\u4E2D\u2026";try{let te=t.querySelector(".front .art canvas")||Ur(i,!0),ue=await jp(i,{artSource:te,dueThreshold:n.dueThreshold||30});o(ue==="shared"?"\u6D77\u62A5\u5DF2\u8C03\u7528\u7CFB\u7EDF\u5206\u4EAB":"\u9AD8\u6E05\u6536\u85CF\u5361\u6D77\u62A5\u5DF2\u4E0B\u8F7D")}catch(q){o("\u6D77\u62A5\u751F\u6210\u5931\u8D25\uFF1A"+(q?.message||""))}finally{B.disabled=!1,B.textContent="\u5206\u4EAB\u6D77\u62A5"}},i.hasExtra&&Ni("extra",i.id).then(q=>{let te=t.querySelector("#extraPreview");te&&q&&(te.src=q)}),t.querySelector("#edit").onclick=()=>a(i);let $=t.querySelector("#markOpened");$&&($.onclick=()=>u(i)),t.querySelector("#bind").onclick=()=>l(i),t.querySelector("#remove").onclick=()=>c(i);let Y=!1;function X(){ra("light");let q=T.classList.toggle("reversed");v.inert=q,C.inert=!q,t.querySelector("#flip span").textContent=q?"\u7FFB\u56DE\u6B63\u9762":"\u7FFB\u9762\u67E5\u770B\u8BE6\u60C5",I.style.visibility=q?"hidden":"visible"}t.querySelector("#flip").onclick=X,v.addEventListener("pointerdown",()=>Y=!1,!0),v.onclick=()=>{Y||X()};function ie(q){let{canvas:te,rotate:ue,zoom:Te,reset:ke}=q,Ge=t.querySelector(".art img");Ge&&Ge.replaceWith(te),te.tabIndex=0,te.setAttribute("aria-label",`${i.name} 3D \u89C6\u56FE\uFF0C\u53EF\u62D6\u52A8\u6216\u4F7F\u7528\u65B9\u5411\u952E\u65CB\u8F6C`);let Pe=new Map,H=null,Z=0;te.onpointerdown=J=>{if(te.setPointerCapture(J.pointerId),Pe.set(J.pointerId,{x:J.clientX,y:J.clientY}),Pe.size===1)H={x:J.clientX,y:J.clientY,startX:J.clientX,startY:J.clientY};else if(Pe.size===2){Y=!0;let[he,V]=[...Pe.values()];Z=Math.hypot(V.x-he.x,V.y-he.y)}},te.onpointermove=J=>{if(!Pe.has(J.pointerId))return;if(Pe.set(J.pointerId,{x:J.clientX,y:J.clientY}),Pe.size===2){let[V,ne]=[...Pe.values()],R=Math.hypot(ne.x-V.x,ne.y-V.y);Z>0&&R>0&&Te(R/Z),Z=R;return}if(!H)return;if(Math.hypot(J.clientX-H.startX,J.clientY-H.startY)>5&&(Y=!0),Y){let V=J.clientX-H.x,ne=J.clientY-H.y;ue(V*.015,ne*.015),H.x=J.clientX,H.y=J.clientY}};let ge=J=>{Pe.delete(J.pointerId),Pe.size<2&&(Z=0),Pe.size===0&&(H=null)};te.onpointerup=ge,te.onpointercancel=ge,te.onwheel=J=>{J.preventDefault(),Te(J.deltaY<0?1.12:.89)},te.onkeydown=J=>{J.key==="ArrowLeft"?(J.preventDefault(),ue(-.18,0)):J.key==="ArrowRight"?(J.preventDefault(),ue(.18,0)):J.key==="ArrowUp"?(J.preventDefault(),ue(0,-.18)):J.key==="ArrowDown"?(J.preventDefault(),ue(0,.18)):J.key==="+"||J.key==="="?(J.preventDefault(),Te(1.15)):J.key==="-"?(J.preventDefault(),Te(.87)):J.key==="0"&&(J.preventDefault(),ke())},S.hidden=!1,t.querySelector("#zoomIn").onclick=()=>Te(1.18),t.querySelector("#zoomOut").onclick=()=>Te(.84),t.querySelector("#resetView").onclick=()=>ke()}function G(){let q=t.querySelector("#modelBar"),te=t.querySelector("#build3d"),ue=t.querySelector("#cancel3d"),Te=t.querySelector("#download3d"),ke=null,Ge=!1,Pe=()=>t.open&&q.isConnected;function H(J){I.textContent=J,te.disabled=!1,te.textContent=ke?Ge?"\u67E5\u770B\u7167\u7247":"\u67E5\u770B 3D":"\u751F\u6210 3D",ue.hidden=!0,Te.hidden=!ke}async function Z(){if(Pe())try{let J=await qp(ke);if(!Pe())return;ie(J),Ge=!0,H("\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u80CC\u9762\u7531 AI \u63A8\u6D4B")}catch{H("\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u9884\u89C8\uFF0C\u53EF\u4E0B\u8F7D\u6A21\u578B")}}async function ge(J){te.disabled=!0,te.textContent="\u751F\u6210\u4E2D\u2026",ue.hidden=!1,I.textContent=J.stageText||"\u6B63\u5728\u672C\u673A\u5EFA\u6A21\uFF0C\u53EF\u5173\u95ED\u5361\u7247\uFF0C\u4FDD\u6301\u9875\u9762\u6253\u5F00",J.onStage=he=>{Pe()&&(I.textContent=he)};try{ke=await J.job,await Z(),Pe()||o("3D \u6A21\u578B\u5DF2\u4FDD\u5B58\uFF0C\u91CD\u65B0\u6253\u5F00\u5361\u7247\u5373\u53EF\u67E5\u770B")}catch(he){let V=he instanceof TypeError||he.message==="\u542F\u52A8\u670D\u52A1"?"\u8BF7\u53CC\u51FB\u9879\u76EE\u4E2D\u7684\u300C\u542F\u52A8mythings.cmd\u300D\u540E\u91CD\u8BD5":he.message;Pe()?H(V):o(V)}}ue.onclick=async()=>{!Ii||Ii.id!==i.id||(ue.disabled=!0,I.textContent="\u6B63\u5728\u53D6\u6D88\u5EFA\u6A21\u2026",Ii.controller?.abort(),await wd().catch(()=>{}),ue.disabled=!1)},te.onclick=()=>{if(Ge){t.querySelector(".art").outerHTML=Qc(i,{preferFull:!0,dueThreshold:n.dueThreshold}),S.hidden=!0,Ge=!1,H("\u7167\u7247\u5361 \xB7 \u70B9\u51FB\u7167\u7247\u7FFB\u9762");return}if(ke)return Z();if(Ii){H("\u8BF7\u7B49\u5F85\u4E0A\u4E00\u4EF6\u7269\u54C1\u751F\u6210\u5B8C\u6210");return}let J=new AbortController,he={id:i.id,controller:J,stageText:"",onStage:null};he.job=Ed(i,{signal:J.signal,onProgress:(V,ne)=>{let R=Sd(V,ne);he.stageText=R,he.onStage?.(R)}}).finally(()=>{Ii===he&&(Ii=null)}),Ii=he,ge(he)},Te.onclick=()=>{let J=document.createElement("a");J.href=URL.createObjectURL(new Blob([ke],{type:"model/gltf-binary"})),J.download=Zo(i.name,`item-${i.id}`)+".glb",J.click(),setTimeout(()=>URL.revokeObjectURL(J.href),3e4)},Ii?.id===i.id?ge(Ii):pd(i.id).then(J=>{Pe()&&(J?(ke=J,Z()):H(i.hasCut?"\u4F7F\u7528\u62A0\u56FE\u5728\u672C\u673A\u5EFA\u6A21 \xB7 \u80CC\u9762\u7531 AI \u63A8\u6D4B":"\u5EFA\u8BAE\u4F7F\u7528\u80CC\u666F\u5E72\u51C0\u7684\u5355\u4EF6\u7269\u54C1\u7167\u7247"))}).catch(()=>H("\u65E0\u6CD5\u8BFB\u53D6\u6A21\u578B\u7F13\u5B58"))}if(i.hasPhoto)G();else try{ie(vh(i.k))}catch{I.textContent="\u9759\u6001\u9884\u89C8 \xB7 \u8F7B\u70B9\u7FFB\u9762"}}var xe=i=>document.querySelector(i),St=xe("dialog"),tm=xe("main"),zo=xe("#toast"),Ah=matchMedia("(prefers-reduced-motion: reduce)"),Bv=matchMedia("(pointer: coarse)"),nm=matchMedia("(prefers-color-scheme: dark)"),kv=[{id:"home",label:"\u9996\u9875",iconIndex:9},{id:"0",label:"\u6536\u85CF\u518C",iconIndex:0},{id:"spaces",label:"\u7A7A\u95F4",iconIndex:10},{id:"1",label:"\u5230\u671F\u63D0\u9192",iconIndex:1},{id:"2",label:"\u5907\u5FD8\u5F55",iconIndex:2}],be=null,st="home",Ln="\u5168\u90E8",vn="\u5168\u90E8\u72B6\u6001",_n="\u5168\u90E8\u4F4D\u7F6E",Ki=!1,li="recent",Yi="grid",ci=0,zt="",Ho="",el=!1,yn=!1,im=!1,_t=new Set,wh=null,tl=null,Vo=null;function Dn(i,e=null){if(clearTimeout(wh),tl=e,zo.replaceChildren(),!i)return;let t=document.createElement("span");if(t.textContent=i,zo.append(t),e){let n=document.createElement("button");n.type="button",n.className="undoBtn",n.textContent="\u64A4\u9500",n.onclick=async()=>{let s=tl;tl=null,clearTimeout(wh),zo.replaceChildren(),s&&await s()},zo.append(n)}wh=setTimeout(()=>{tl=null,zo.replaceChildren()},e?6500:2800)}function Rs(i){return be.items.find(e=>e.id===Number(i))}function Ch(){let i=be.items.map(t=>t.loc.trim()).filter(Boolean),e=(be.spaces||[]).map(t=>wn(be.spaces,t.id)).filter(Boolean);return[...new Set([...i,...e])].sort((t,n)=>t.localeCompare(n,"zh-CN"))}function Zi(i,e){St.onclose=null,St.classList.remove("viewer"),St.innerHTML=`<div class="row between"><h2>${ee(i)}</h2><button aria-label="\u5173\u95ED" id="close">${Ut(7)}</button></div>${e}`,xe("#close").onclick=()=>St.close(),St.showModal(),St.scrollTop=0}St.addEventListener("click",i=>{i.target===St&&St.close()});async function Et(i,e="",t={}){let{added:n=!1,mediaChanges:s=null,spaceMediaChange:r=null,keepModal:o=!1,undoAction:a=null}=t;try{return be=await hd(i,{mediaChanges:s,spaceMediaChange:r}),!o&&St.open&&St.close(),ui(),n&&zv(),e&&Dn(e,a),$r(be),be}catch(l){return Dn("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u7A7A\u95F4\uFF1A"+(l?.message||"")),null}}function zv(){let i=xe(".card");i&&(i.getBoundingClientRect().top<0&&window.scrollTo(0,0),!Ah.matches&&(i.classList.add("arrive"),i.addEventListener("animationend",e=>{e.animationName==="arrive"&&i.classList.remove("arrive")})))}function Rh(i,e){if(!e)return!0;let t=be.notes.filter(n=>n.link===i.id).map(n=>n.text).join(" ");return[i.name,i.loc,i.cat,i.memo||"",i.lentTo||"",t].join(" ").toLowerCase().includes(e)}function sm(i){let e=Ln==="\u5168\u90E8"||i.cat===Ln||Ln==="\u7279\u522B\u6536\u85CF"&&i.fav,t=_n==="\u5168\u90E8\u4F4D\u7F6E"||i.loc===_n;if(!e||!t)return!1;if(vn!=="\u5168\u90E8\u72B6\u6001"){let n=Us(i,be.dueThreshold||30);if(vn==="expiring"||vn==="expired"){if(n.key!==vn)return!1}else if((i.status||"normal")!==vn)return!1}return Rh(i,zt.trim().toLowerCase())}function Hv(i){let e=[...i];return li==="due"?e.sort((t,n)=>Pt(bt(t,be.dueThreshold).date)-Pt(bt(n,be.dueThreshold).date)):li==="name"?e.sort((t,n)=>t.name.localeCompare(n.name,"zh-CN")):li==="loc"?e.sort((t,n)=>t.loc.localeCompare(n.loc,"zh-CN")||t.name.localeCompare(n.name,"zh-CN")):li==="cat"&&e.sort((t,n)=>t.cat.localeCompare(n.cat,"zh-CN")||t.name.localeCompare(n.name,"zh-CN")),e}function rm(){let i=be?.theme||"auto",e=i==="auto"?nm.matches?"dark":"light":i;document.documentElement.dataset.theme=e;let t=xe("#themeBtn");t&&(t.textContent=e==="dark"?"\u2600\uFE0F":"\u{1F319}",t.title=e==="dark"?"\u5207\u6362\u6D45\u8272\u6A21\u5F0F":"\u5207\u6362\u6DF1\u8272\u6A21\u5F0F")}nm.addEventListener("change",()=>rm());function Fr(i){let e=_t.has(i.id),t=yn&&st===0;return`<article class="card ${i.finish||"prism"} ${t&&e?"picked":""}" style="${Mh(i)}">
    <div class="face">
      <button class="open" data-show="${i.id}">
        <div class="serial"><b>\u2726</b> #${String(i.id).padStart(4,"0")}</div>
        ${Qc(i,{preferFull:!1,dueThreshold:be.dueThreshold})}
        <div class="name">${ee(i.name)}</div>
        <span class="loc">${Ut(6)}${ee(i.loc)}</span>
      </button>
      ${t?`<button class="pickBox ${e?"checked":""}" aria-label="\u9009\u62E9\u7269\u54C1" aria-pressed="${e}" data-pick="${i.id}">${e?"\u2713":""}</button>`:`<button class="fav ${i.fav?"liked":""}" aria-label="\u7279\u522B\u6536\u85CF" aria-pressed="${!!i.fav}" data-fav="${i.id}">${Ut(5)}</button>`}
    </div>
  </article>`}function Ih(){document.querySelectorAll(".card").forEach(i=>Sh(i,Ah))}function Vv(){if(im)return"";let i=location.protocol==="file:",e=be.items.some(t=>!t.demo);return i&&e?`<div class="migrationBanner">
      <span>\u5F53\u524D\u4EE5\u672C\u5730\u6587\u4EF6 (file://) \u6253\u5F00\u3002\u82E5\u6539\u7528\u300C\u542F\u52A8mythings.cmd\u300D(127.0.0.1)\uFF0C\u9700\u5148\u5BFC\u51FA\u8FC1\u79FB\u5305\u518D\u5BFC\u5165\u3002</span>
      <div class="row" style="margin:0">
        <button type="button" class="soft slim" id="quickExportMigrate">\u4E00\u952E\u5BFC\u51FA\u8FC1\u79FB\u5305</button>
        <button type="button" class="soft slim" id="dismissBanner">\u77E5\u9053\u4E86</button>
      </div>
    </div>`:!i&&!e&&be.notes.length===0?`<div class="migrationBanner">
      <span>\u6B22\u8FCE\u4F7F\u7528\u672C\u5730\u670D\u52A1\u5165\u53E3\uFF01\u5982\u679C\u4F60\u4E4B\u524D\u76F4\u63A5\u6253\u5F00\u8FC7 index.html \u5E76\u5F55\u5165\u8FC7\u7269\u54C1\uFF0C\u53EF\u4ECE\u65E7\u9875\u9762\u5BFC\u51FA\u540E\u5728\u6B64\u5BFC\u5165\u3002</span>
      <div class="row" style="margin:0">
        <button type="button" class="soft slim" id="openSettingsFromBanner">\u524D\u5F80\u5BFC\u5165\u8FC1\u79FB\u5305</button>
        <button type="button" class="soft slim" id="dismissBanner">\u77E5\u9053\u4E86</button>
      </div>
    </div>`:""}function om(i,e){i&&(i.onclick=()=>{if(Vo){Vo(),Vo=null,i.classList.remove("listening");return}if(!rd()){Dn("\u5F53\u524D\u6D4F\u89C8\u5668\u6682\u4E0D\u652F\u6301\u8BED\u97F3\u641C\u7D22\uFF0C\u5EFA\u8BAE\u4F7F\u7528 Edge / Chrome");return}i.classList.add("listening"),Dn("\u6B63\u5728\u8046\u542C\uFF0C\u8BF7\u8BF4\u51FA\u4F60\u60F3\u627E\u7684\u7269\u54C1\u6216\u95EE\u9898\u2026"),Vo=od({onInterim:t=>e(t,!1),onResult:t=>e(t,!0),onError:t=>Dn(t),onEnd:()=>{Vo=null,i.classList.remove("listening")}})})}function Go(i){let e=be.notes.filter(d=>!d.done).sort((d,f)=>(d.when||"z").localeCompare(f.when||"z")),t=be.items.filter(d=>d.status==="lent"||d.status==="lost"),n=i.length+e.length+t.length,s=zt.trim(),r=s.toLowerCase(),o=s?(()=>{let f=id(s)?sd(s,be):null,g=f?f.items:be.items.filter(m=>Rh(m,r)),x=f?f.notes:[];return`<div class="homeBlock">
          ${f?`<div class="nlAnswerCard">
                  <div class="nlHead"><span>\u2728 \u667A\u80FD\u67E5\u7269\u56DE\u7B54</span><button type="button" class="soft slim" id="clearHomeQuery">\u6E05\u9664</button></div>
                  <p class="nlText">${ee(f.answer)}</p>
                </div>`:`<div class="row between">
                  <h3>\u{1F50D} \u641C\u7D22\u7ED3\u679C\uFF08${g.length}\uFF09</h3>
                  <button type="button" class="soft slim" id="goGallerySearch">\u5728\u6536\u85CF\u518C\u4E2D\u7B5B\u9009 \u2192</button>
                </div>`}
          ${g.length?`<div class="grid">${g.map(Fr).join("")}</div>`:x.length||f?"":'<p class="hint">\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u7269\u54C1\uFF0C\u8BD5\u8BD5\u6362\u4E2A\u5173\u952E\u8BCD\u3002</p>'}
          ${x.length?`<div style="margin-top:12px">${x.map(m=>`<div class="entry compact">
                      <button data-note="${m.id}">
                        <span class="${m.done?"done":""}">\u25CB ${ee(m.text)}<small>${m.when?ee(m.when.replace("T"," ")):"\u65E0\u8BA1\u5212\u65F6\u95F4"}</small></span>
                      </button>
                      <button class="soft slim" data-toggle="${m.id}">${m.done?"\u64A4\u9500":"\u5B8C\u6210"}</button>
                    </div>`).join("")}</div>`:""}
        </div>`})():"",a=be.items.slice(0,4),l=(be.spaces||[]).filter(d=>!d.parentId).slice(0,6);xe("section").innerHTML=`
    <div class="homeHero">
      <div class="homeHeroTop">
        <div>
          <h2>${Zh()} \u{1F44B}</h2>
          <p class="heroSub">${n?`\u4ECA\u5929\u6709 <b>${n}</b> \u4EF6\u4E8B\u60C5\u9700\u8981\u5173\u6CE8`:"\u4E00\u5207\u4E95\u4E95\u6709\u6761\uFF0C\u4ECA\u5929\u6CA1\u6709\u7D27\u6025\u63D0\u9192"}</p>
        </div>
        <div class="search homeSearch">
          ${Ut(4)}
          <input type="search" id="homeSearchInput" placeholder="\u641C\u7269\u54C1\uFF0C\u6216\u76F4\u63A5\u95EE\uFF1A\u8033\u673A\u5728\u54EA\uFF1F\u54EA\u4E9B\u5316\u5986\u54C1\u4E0B\u4E2A\u6708\u8FC7\u671F\uFF1F" value="${ee(zt)}">
          <button type="button" class="voiceBtn" id="homeVoiceBtn" aria-label="\u8BED\u97F3\u641C\u7D22" title="\u8BED\u97F3\u641C\u7D22">\u{1F399}\uFE0F</button>
        </div>
      </div>
      ${s?"":`<div class="nlPrompts">
              ${nd.map(d=>`<button type="button" class="promptChip" data-nl-prompt="${ee(d)}">${ee(d)}</button>`).join("")}
            </div>`}
    </div>

    ${o}

    <div class="statGrid">
      <button type="button" class="statCard" data-page="0">
        <span class="statNum">${be.items.length}</span>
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
            ${a.length?`<div class="grid">${a.map(Fr).join("")}</div>`:'<p class="hint">\u8FD8\u6CA1\u6709\u6536\u85CF\u7269\u54C1\uFF0C\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u6DFB\u52A0\u7269\u54C1\u300D\u5236\u4F5C\u7B2C\u4E00\u5F20\u95EA\u5361\u5427\u3002</p>'}
          </div>`}

    <div class="homeColumns">
      <div class="homeBlock">
        <div class="row between">
          <h3>\u23F3 \u5373\u5C06\u8FC7\u671F</h3>
          <button type="button" class="soft slim" data-page="1">\u5168\u90E8 (${i.length})</button>
        </div>
        ${i.length?i.slice(0,4).map(({item:d,exp:f})=>`<div class="entry compact">
                    <button data-show="${d.id}">
                      <img src="${Ur(d)}">
                      <span>${ee(d.name)}<small>${ee(d.loc)} \xB7 ${f.source==="pao"?"\u5F00\u5C01\u5230\u671F ":""}${f.date}</small></span>
                    </button>
                    <span class="danger">${Ht(f.date)}</span>
                  </div>`).join(""):'<p class="hint">\u6682\u65E0\u4E34\u671F\u6216\u8FC7\u671F\u7269\u54C1</p>'}
      </div>

      <div class="homeBlock">
        <div class="row between">
          <h3>\u{1F4DD} \u5F85\u529E\u5907\u5FD8</h3>
          <button type="button" class="soft slim" data-page="2">\u5168\u90E8 (${e.length})</button>
        </div>
        ${e.length?e.slice(0,4).map(d=>{let f=zr(d.repeat);return`<div class="entry compact">
                    <button data-note="${d.id}">
                      <span>\u25CB ${ee(d.text)}${f.key!=="none"?`<em class="repeatBadge">\u{1F501} ${f.label}</em>`:""}<small>${d.when?ee(d.when.replace("T"," ")):"\u65E0\u8BA1\u5212\u65F6\u95F4"}</small></span>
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
                    <b>${ee(d.name)}</b>
                    <small>${d.status==="lent"?d.lentTo?`\u501F\u7ED9 ${ee(d.lentTo)}`:"\u5DF2\u501F\u51FA":"\u627E\u4E0D\u5230"}</small>
                  </button>`).join("")}
            </div>
          </div>`:""}

    <div class="homeBlock">
      <div class="row between">
        <h3>\u{1F3E0} \u6211\u7684\u7A7A\u95F4</h3>
        <button type="button" class="soft slim" data-page="spaces">\u8FDB\u5165\u7A7A\u95F4\u7BA1\u7406 \u2192</button>
      </div>
      <div class="subSpaceChips">
        ${l.map(d=>`<button type="button" class="spaceChip" data-jump-space="${ee(d.id)}">
              <span>${ee(d.icon)}</span>
              <b>${ee(d.name)}</b>
            </button>`).join("")}
      </div>
    </div>`,Ih();let c=xe("#homeSearchInput");c.oninput=d=>{zt=d.target.value,Go(i);let f=xe("#homeSearchInput");f&&(f.focus(),f.setSelectionRange(zt.length,zt.length))},om(xe("#homeVoiceBtn"),d=>{zt=d,Go(i)});let u=xe("#clearHomeQuery");u&&(u.onclick=()=>{zt="",Go(i)}),document.querySelectorAll("[data-nl-prompt]").forEach(d=>{d.onclick=()=>{zt=d.dataset.nlPrompt,Go(i)}});let h=xe("#goGallerySearch");h&&(h.onclick=()=>{st=0,ui()}),document.querySelectorAll("[data-jump-space]").forEach(d=>{d.onclick=()=>{Dd(d.dataset.jumpSpace),st="spaces",ui()}})}function Yt(){let i=be.categories||Sn;Ln!=="\u5168\u90E8"&&Ln!=="\u7279\u522B\u6536\u85CF"&&!i.includes(Ln)&&(Ln="\u5168\u90E8");let e=Ch();_n!=="\u5168\u90E8\u4F4D\u7F6E"&&!e.includes(_n)&&(_n="\u5168\u90E8\u4F4D\u7F6E");let t=Hv(be.items.filter(sm)),n=Ki?`<div class="locMenu" role="menu">
        <button type="button" class="${_n==="\u5168\u90E8\u4F4D\u7F6E"?"on":""}" data-loc="\u5168\u90E8\u4F4D\u7F6E">\u5168\u90E8\u4F4D\u7F6E</button>
        ${e.map(h=>`<button type="button" class="${_n===h?"on":""}" data-loc="${ee(h)}">${ee(h)}</button>`).join("")}
      </div>`:"",s=`
    <div class="filters">
      ${["\u5168\u90E8",...i,"\u7279\u522B\u6536\u85CF"].map(h=>`<button class="${Ln===h?"on":""}" data-filter="${ee(h)}">${h==="\u7279\u522B\u6536\u85CF"?Ut(5):""}${ee(h)}</button>`).join("")}
    </div>
    <div class="subbar">
      <div class="locWrap">
        <button type="button" class="soft slim ${_n!=="\u5168\u90E8\u4F4D\u7F6E"?"on":""}" id="locFilterBtn" aria-expanded="${Ki}">${Ut(6)}<span>${ee(_n)}</span></button>
        ${n}
      </div>
      <select id="statusSelect" aria-label="\u6309\u72B6\u6001\u7B5B\u9009">
        <option value="\u5168\u90E8\u72B6\u6001" ${vn==="\u5168\u90E8\u72B6\u6001"?"selected":""}>\u5168\u90E8\u72B6\u6001</option>
        ${Qi.map(h=>`<option value="${h.key}" ${vn===h.key?"selected":""}>${h.badge} ${h.label}</option>`).join("")}
        <option value="expiring" ${vn==="expiring"?"selected":""}>\u{1F7E0} \u5373\u5C06\u8FC7\u671F</option>
        <option value="expired" ${vn==="expired"?"selected":""}>\u{1F534} \u5DF2\u8FC7\u671F</option>
      </select>
      <select id="sortSelect" aria-label="\u6392\u5E8F\u65B9\u5F0F">
        <option value="recent" ${li==="recent"?"selected":""}>\u9ED8\u8BA4\u6392\u5E8F</option>
        <option value="due" ${li==="due"?"selected":""}>\u5230\u671F\u65F6\u95F4\u4F18\u5148</option>
        <option value="name" ${li==="name"?"selected":""}>\u6309\u540D\u79F0\u6392\u5E8F</option>
        <option value="loc" ${li==="loc"?"selected":""}>\u6309\u4F4D\u7F6E\u5206\u7EC4</option>
        <option value="cat" ${li==="cat"?"selected":""}>\u6309\u5206\u7C7B\u6392\u5E8F</option>
      </select>
      <div class="viewSwitch" role="group" aria-label="\u5207\u6362\u6D4F\u89C8\u6A21\u5F0F">
        <button type="button" class="${Yi==="grid"?"on":""}" data-view="grid">\u7F51\u683C</button>
        <button type="button" class="${Yi==="deck"?"on":""}" data-view="deck">\u5361\u5806</button>
        <button type="button" class="${Yi==="timeline"?"on":""}" data-view="timeline">\u65F6\u95F4\u8F74</button>
      </div>
      <button type="button" class="soft slim ${yn?"on":""}" id="toggleBatch">${yn?"\u5B8C\u6210\u6279\u91CF":"\u6279\u91CF\u7BA1\u7406"}</button>
    </div>
    ${yn?`<div class="batchBar">
            <span>\u5DF2\u9009 ${_t.size} \u9879</span>
            <button type="button" class="soft slim" id="batchAll">${_t.size===t.length&&t.length?"\u53D6\u6D88\u5168\u9009":"\u5168\u9009\u5F53\u524D"}</button>
            <button type="button" class="soft slim" id="batchMove" ${_t.size?"":"disabled"}>\u6279\u91CF\u6539\u4F4D\u7F6E</button>
            <button type="button" class="soft slim" id="batchCat" ${_t.size?"":"disabled"}>\u6279\u91CF\u6539\u5206\u7C7B</button>
            <button type="button" class="soft slim danger" id="batchDel" ${_t.size?"":"disabled"}>\u6279\u91CF\u5220\u9664</button>
          </div>`:""}`,r=be.album||{title:"\u6211\u7684\u6536\u85CF",subtitle:"\u628A\u65E5\u5E38\u7269\u54C1\u53D8\u6210\u53EF\u628A\u73A9\u7684 3D \u95EA\u5361",cover:"aurora"},o=Jh(r.cover),a=Qo(be),l=`
    <div class="albumBanner" style="background:${o.grad}">
      <div>
        <div class="albumTitle">${ee(r.title)}</div>
        <div class="albumSub">${ee(r.subtitle)}</div>
      </div>
      <button type="button" class="albumPill" id="openAlbumSettings">\u{1F3C6} \u6210\u5C31 ${a.unlockedCount}/${a.totalCount} \xB7 \u81EA\u5B9A\u4E49\u5C01\u9762</button>
    </div>`,c="";if(!t.length)c='<p class="hint">\u8FD9\u91CC\u8FD8\u6CA1\u6709\u7269\u54C1\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u5206\u7C7B\u6216\u6DFB\u52A0\u4E00\u4EF6\u3002</p>';else if(Yi==="deck")ci>=t.length&&(ci=0),ci<0&&(ci=t.length-1),c=`
      <div class="deckView">
        <div class="deckStage" id="deckStage">
          ${[0,1,2].map(d=>({item:t[(ci+d)%t.length],offset:d})).filter((d,f,g)=>g.findIndex(x=>x.item.id===d.item.id)===f).reverse().map(({item:d,offset:f})=>`<div class="deckSlot offset-${f}">${Fr(d)}</div>`).join("")}
        </div>
        <div class="deckControls">
          <button type="button" class="soft slim" id="deckPrev">\u2190 \u4E0A\u4E00\u5F20</button>
          <span class="deckCounter">${ci+1} / ${t.length}</span>
          <button type="button" class="soft slim" id="deckNext">\u4E0B\u4E00\u5F20 \u2192</button>
        </div>
      </div>`;else if(Yi==="timeline"){let h=new Map;for(let f of t){let g=f.buy?f.buy.slice(0,7):"\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F";h.has(g)||h.set(g,[]),h.get(g).push(f)}c=`<div class="timelineList">
      ${[...h.keys()].sort((f,g)=>f==="\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F"?1:g==="\u672A\u6807\u6CE8\u8D2D\u5165\u65E5\u671F"?-1:g.localeCompare(f)).map(f=>`<div class="timelineGroup">
            <div class="timelineDate"><span>\u2726</span><b>${ee(f)}</b><small>${h.get(f).length} \u4EF6</small></div>
            <div class="grid">${h.get(f).map(Fr).join("")}</div>
          </div>`).join("")}
    </div>`}else c='<div class="grid">'+t.map(Fr).join("")+"</div>";xe("section").innerHTML=l+s+c;let u=xe("#openAlbumSettings");if(u&&(u.onclick=()=>Dh()),document.querySelectorAll(".viewSwitch [data-view]").forEach(h=>{h.onclick=()=>{Yi=h.dataset.view,Yi!=="grid"&&(yn=!1,_t.clear()),Yt()}}),Yi==="deck"&&t.length){let h=()=>{ci=(ci+1)%t.length,Yt()},d=()=>{ci=(ci-1+t.length)%t.length,Yt()};xe("#deckNext").onclick=h,xe("#deckPrev").onclick=d;let f=xe("#deckStage"),g=null;f.onpointerdown=x=>{g=x.clientX},f.onpointerup=x=>{if(g===null)return;let m=x.clientX-g;g=null,m<-45?h():m>45&&d()}}xe("#locFilterBtn").onclick=h=>{h.stopPropagation(),Ki=!Ki,Yt()},document.querySelectorAll(".locMenu [data-loc]").forEach(h=>{h.onclick=d=>{d.stopPropagation(),_n=h.dataset.loc,Ki=!1,Yt()}}),xe("#statusSelect").onchange=h=>{vn=h.target.value,Yt()},xe("#sortSelect").onchange=h=>{li=h.target.value,Yt()},xe("#toggleBatch").onclick=()=>{yn=!yn,_t.clear(),Yt()},yn&&(xe("#batchAll").onclick=()=>{_t.size===t.length&&t.length?_t.clear():t.forEach(h=>_t.add(h.id)),Yt()},xe("#batchMove").onclick=()=>Gv(),xe("#batchCat").onclick=()=>Wv(),xe("#batchDel").onclick=()=>Ph(h=>_t.has(h.id),{skipConfirm:!1})),Ih()}function Gv(){let i=Ch(),e=new Set(_t);Zi(`\u6279\u91CF\u4FEE\u6539\u4F4D\u7F6E\uFF08${e.size} \u4EF6\uFF09`,`<form id="batchForm">
      <label>\u65B0\u7684\u5B58\u653E\u4F4D\u7F6E
        <input name="loc" list="batchLocList" required maxlength="100" placeholder="\u4F8B\u5982 \u4E66\u623F\u7B2C\u4E8C\u5C42\u62BD\u5C49">
        <datalist id="batchLocList">${i.map(t=>`<option value="${ee(t)}">`).join("")}</datalist>
      </label>
      <button class="primary wide" type="submit">\u786E\u8BA4\u4FEE\u6539</button>
    </form>`),xe("#batchForm").onsubmit=async t=>{t.preventDefault();let n=t.target.loc.value.trim();if(!n)return;let s=new Date().toISOString();yn=!1,_t.clear(),await Et(r=>({...r,items:r.items.map(o=>{if(!e.has(o.id))return o;let a=o.loc!==n?[...o.locHistory||[],{from:o.loc,to:n,at:s}].slice(-30):o.locHistory||[];return{...o,loc:n,locHistory:a}})}),`\u5DF2\u66F4\u65B0 ${e.size} \u4EF6\u7269\u54C1\u7684\u4F4D\u7F6E`)}}function Wv(){let i=new Set(_t);Zi(`\u6279\u91CF\u4FEE\u6539\u5206\u7C7B\uFF08${i.size} \u4EF6\uFF09`,`<form id="batchForm">
      <label>\u76EE\u6807\u5206\u7C7B
        <select name="cat">${be.categories.map(e=>`<option>${ee(e)}</option>`).join("")}</select>
      </label>
      <button class="primary wide" type="submit">\u786E\u8BA4\u4FEE\u6539</button>
    </form>`),xe("#batchForm").onsubmit=async e=>{e.preventDefault();let t=e.target.cat.value;yn=!1,_t.clear(),await Et(n=>({...n,items:n.items.map(s=>i.has(s.id)?{...s,cat:t}:s)}),`\u5DF2\u5C06 ${i.size} \u4EF6\u7269\u54C1\u79FB\u81F3\u300C${t}\u300D`)}}function Th(){let i=Ho.trim().toLowerCase(),e=[...be.notes].filter(r=>{if(el&&r.done)return!1;if(!i)return!0;let o=Rs(r.link);return[r.text,r.when||"",o?.name||"",o?.loc||""].join(" ").toLowerCase().includes(i)}).sort((r,o)=>Number(r.done)-Number(o.done)||(r.when||"z").localeCompare(o.when||"z")),t=`
    <div class="subbar notesBar">
      <div class="search slimSearch">${Ut(4)}<input id="noteSearch" type="search" placeholder="\u641C\u7D22\u5907\u5FD8\u6216\u5173\u8054\u7269\u54C1" value="${ee(Ho)}"></div>
      <button type="button" class="soft slim ${el?"on":""}" id="toggleTodoOnly">\u4EC5\u770B\u5F85\u529E</button>
      <button type="button" class="soft slim" id="exportNotesIcs">\u5BFC\u51FA .ics</button>
    </div>`,n=e.map(r=>{let o=zr(r.repeat);return`<div class="entry">
        <button data-note="${r.id}">
          <span class="${r.done?"done":""}">${ee(r.text)}${o.key!=="none"?`<em class="repeatBadge">\u{1F501} ${o.label}</em>`:""}<small>${r.when?ee(r.when.replace("T"," ")):""}</small></span>
        </button>
        ${Rs(r.link)?`<button data-show="${r.link}">${ee(Rs(r.link).name)}</button>`:""}
        <button class="soft" data-toggle="${r.id}">${r.done?"\u64A4\u9500":"\u5B8C\u6210"}</button>
      </div>`}).join("");xe("section").innerHTML=t+(n||'<p class="hint">\u8FD8\u6CA1\u6709\u5339\u914D\u7684\u5907\u5FD8\uFF0C\u70B9\u51FB\u300C\u65B0\u5EFA\u5907\u5FD8\u300D\u8BB0\u5F55\u4E00\u4EF6\u4E8B</p>');let s=xe("#noteSearch");s.oninput=r=>{Ho=r.target.value,Th();let o=xe("#noteSearch");o&&(o.focus(),o.setSelectionRange(Ho.length,Ho.length))},xe("#toggleTodoOnly").onclick=()=>{el=!el,Th()},xe("#exportNotesIcs").onclick=()=>{let r=na(be);Vs(new Blob([r],{type:"text/calendar;charset=utf-8"}),`mythings-reminders-${mt()}.ics`),Dn("\u65E5\u5386\u6587\u4EF6\u5DF2\u5BFC\u51FA")}}function $v(i){let e=i.filter(l=>l.diff<0),t=i.filter(l=>l.diff>=0&&l.diff<=7),n=i.filter(l=>l.diff>7),s=be.items.filter(l=>l.status==="lent"&&l.returnBy).map(l=>({item:l,diff:Pt(l.returnBy)})).sort((l,c)=>l.diff-c.diff),r=(l,c,u)=>u.length?`<div class="reminderGroup ${c}">
          <h3>${l}\uFF08${u.length}\uFF09</h3>
          ${u.map(({item:h,exp:d})=>`<div class="entry">
                <button data-show="${h.id}">
                  <img src="${Ur(h)}">
                  <span>${ee(h.name)}<small>${ee(h.loc)} \xB7 ${d.source==="pao"?`\u5F00\u5C01\u5230\u671F ${d.date} (${h.paoMonths}M)`:`\u5305\u88C5\u5230\u671F ${d.date}`}</small></span>
                </button>
                <span class="danger">${Ht(d.date)}</span>
                <button type="button" class="soft slim" data-mark-used="${h.id}" title="\u6807\u8BB0\u4E3A\u5DF2\u7528\u5B8C\u5E76\u79FB\u51FA\u8FC7\u671F\u63D0\u9192">\u5DF2\u7528\u5B8C</button>
              </div>`).join("")}
        </div>`:"",o=s.length?`<div class="reminderGroup lent">
        <h3>\u{1F7E1} \u501F\u51FA\u5F52\u8FD8\u8DDF\u8E2A\uFF08${s.length}\uFF09</h3>
        ${s.map(({item:l})=>`<div class="entry">
              <button data-show="${l.id}">
                <img src="${Ur(l)}">
                <span>${ee(l.name)}<small>\u501F\u7ED9 ${ee(l.lentTo||"\u672A\u586B\u5199")} \xB7 \u9884\u8BA1 ${l.returnBy} \u5F52\u8FD8</small></span>
              </button>
              <span class="danger">${Ht(l.returnBy)}</span>
              <button type="button" class="soft slim" data-mark-returned="${l.id}">\u5DF2\u5F52\u8FD8</button>
            </div>`).join("")}
      </div>`:"",a=r("\u{1F534} \u5DF2\u8FC7\u671F","expired",e)+r("\u{1F7E0} 7 \u5929\u5185\u7D27\u6025\u5904\u7406","urgent",t)+r("\u{1F7E1} \u5373\u5C06\u5230\u671F","upcoming",n)+o;xe("section").innerHTML=a||'<p class="hint">\u6682\u65E0\u4E34\u671F\u3001\u8FC7\u671F\u6216\u5F85\u5F52\u8FD8\u7269\u54C1</p>'}function ui(){rm();let{items:i,notes:e}=be,t=be.dueThreshold||30,n=i.map(c=>{let u=c.status||"normal";if(u==="used"||u==="archived")return null;let h=bt(c,t);if(!h.date)return null;let d=Pt(h.date);return d>h.threshold?null:{item:c,exp:h,diff:d}}).filter(Boolean).sort((c,u)=>c.diff-u.diff);xe("nav").innerHTML=kv.map(c=>{let u=String(st)===c.id,h=c.id==="1"&&n.length?`<small>${n.length}</small>`:"";return`<button class="${u?"on":""}" data-page="${c.id}">${Ut(c.iconIndex)}<span>${c.label}</span>${h}</button>`}).join("");let s=st===2?"\u65B0\u5EFA\u5907\u5FD8":st==="spaces"?"\u65B0\u5EFA\u7A7A\u95F4":"\u6DFB\u52A0\u7269\u54C1";xe("#add").innerHTML=Ut(3)+s;let r=st==="home"?"":st===0?`<h1>\u6211\u7684\u6536\u85CF<small>${i.length} \u4EF6\u7269\u54C1</small></h1>`:st==="spaces"?`<h1>\u7A7A\u95F4\u7BA1\u7406<small>${(be.spaces||[]).length} \u4E2A\u7A7A\u95F4</small></h1>`:st===1?`<h1>\u5230\u671F\u63D0\u9192<small>${t} \u5929\u5185\u53CA\u5DF2\u8FC7\u671F</small></h1>`:`<h1>\u5907\u5FD8\u5F55<small>${e.filter(c=>!c.done).length} \u9879\u5F85\u529E</small></h1>`;tm.innerHTML=`
    ${Vv()}
    ${r?`<div class="title">
            ${r}
            ${st===0?`<div class="search">${Ut(4)}<input type="search" placeholder="\u641C\u7D22\u7269\u54C1\u3001\u4F4D\u7F6E\u3001\u5206\u7C7B\u6216\u5907\u6CE8" value="${ee(zt)}"><button type="button" class="voiceBtn" id="galleryVoiceBtn" aria-label="\u8BED\u97F3\u641C\u7D22" title="\u8BED\u97F3\u641C\u7D22">\u{1F399}\uFE0F</button></div>`:""}
          </div>`:""}
    ${st===1||st===2?'<p class="hint">\u63D0\u9192\u4EC5\u5728\u5E94\u7528\u5185\u663E\u793A\uFF0C\u53EF\u5728\u300C\u6570\u636E\u4E0E\u8BBE\u7F6E\u300D\u4E2D\u5BFC\u51FA .ics \u65E5\u5386</p>':""}
    <section></section>
    <footer>
      <span>\u672C\u5730\u79BB\u7EBF\u5B58\u50A8</span>
      <button type="button" id="openSettings">${Ut(8)}\u6570\u636E\u4E0E\u8BBE\u7F6E</button>
      ${i.some(c=>c.demo)?'<button type="button" id="clear">\u6E05\u9664\u793A\u4F8B\u7269\u54C1</button>':""}
    </footer>`;let o=xe("#dismissBanner");o&&(o.onclick=()=>{im=!0,ui()});let a=xe("#quickExportMigrate");a&&(a.onclick=async()=>{let c=await ta(be,{includeMeshes:!1});Vs(new Blob([JSON.stringify(c)],{type:"application/json"}),ia()),Dn("\u8FC1\u79FB\u5907\u4EFD\u5305\u5DF2\u5BFC\u51FA\uFF0C\u53EF\u5728 127.0.0.1 \u9875\u9762\u5BFC\u5165")});let l=xe("#openSettingsFromBanner");l&&(l.onclick=()=>Dh()),st==="home"?Go(n):st===0?(xe(".search input").oninput=c=>{zt=c.target.value,Yt()},om(xe("#galleryVoiceBtn"),c=>{zt=c;let u=xe(".search input");u&&(u.value=c),Yt()}),Yt()):st==="spaces"?Xr(xe("section"),{modal:St,getState:()=>be,openModal:Zi,cardHtml:Fr,bindAllCards:Ih,toast:Dn,onMutate:Et,onOpenItem:c=>Lh(Rs(c)),onAddItemInSpace:(c,u)=>nl({spaceId:c,loc:u})}):st===1?$v(n):Th()}async function Ph(i,{skipConfirm:e=!1}={}){let t=be.items.filter(i);if(!t.length||!e&&!confirm(`\u786E\u8BA4\u5220\u9664\u8FD9 ${t.length} \u4EF6\u7269\u54C1\uFF1F\u5173\u8054\u5907\u5FD8\u4F1A\u4FDD\u7559\uFF0C\u5220\u9664\u540E\u53EF\u7ACB\u5373\u64A4\u9500\u3002`))return;let n=new Map;for(let o of t)n.set(o.id,await dd(o.id));let s=new Set(t.map(o=>o.id)),r=new Map;for(let o of be.notes)s.has(o.link)&&r.set(o.id,o.link);yn=!1,_t.clear(),await Et(o=>({...o,items:o.items.filter(a=>!s.has(a.id)),notes:o.notes.map(a=>s.has(a.link)?{...a,link:0}:a)}),`\u5DF2\u5220\u9664 ${t.length} \u4EF6\u7269\u54C1`,{undoAction:async()=>{be=await fd(t,r,n),ui(),Dn("\u5DF2\u6062\u590D\u5220\u9664\u7684\u7269\u54C1")}})}function Lh(i){i&&Qp(i,{modal:St,state:be,motion:Ah,openModal:Zi,toast:Dn,onEdit:e=>nl(e),onBind:e=>Eh({link:e.id}),onRemove:e=>Ph(t=>t.id===e.id,{skipConfirm:!0}),onMarkOpened:async e=>{let t=mt(),n=e.paoMonths>0?e.paoMonths:e.cat==="\u7F8E\u5986"?12:6,r=(await Et(o=>({...o,items:o.items.map(a=>a.id===e.id?{...a,opened:!0,openedAt:t,paoMonths:n}:a)}),`\u5DF2\u6807\u8BB0\u4ECA\u65E5\u5F00\u5C01\uFF08\u5F00\u5C01\u671F ${n} \u4E2A\u6708\uFF09`))?.items?.find(o=>o.id===e.id);r&&Lh(r)}})}async function nl(i={}){let e=i.k??0,t=i.id&&i.hasPhoto?await Ni("photo",i.id):"",n=i.id&&i.hasCut?await Ni("cut",i.id):"",s=i.id&&i.hasExtra?await Ni("extra",i.id):"",r=null,o=null,a=null,l=null,c=!1,u=!1,h=!1,d=!!(n&&i.useCut),f=null,g=0,x=!1,m=be.categories||Sn,p=i.cat&&m.includes(i.cat)?i.cat:m[0],M=Ch(),b=be.spaces||[],_=i.status||"normal",T=Bv.matches;Zi(i.id?"\u7F16\u8F91\u7269\u54C1":"\u6DFB\u52A0\u7269\u54C1",`<form>
      <div class="icons">
        ${al.map((V,ne)=>`<button type="button" title="${V}"><img src="${ne}.png" alt="${V}"></button>`).join("")}
      </div>
      <input type="file" accept="image/*" hidden>
      <div class="row capture">
        ${T?'<button type="button" class="primary" id="snap">\u62CD\u7167\u8BC6\u522B</button>':""}
        <button type="button" class="${T?"soft":"primary"}" id="pick">\u9009\u62E9\u7167\u7247</button>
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
          ${Ds.map((V,ne)=>`<label class="${V}"><input type="radio" name="finish" value="${V}" ${(i.finish||"prism")===V?"checked":""}><span>${Ns[ne]}</span></label>`).join("")}
        </div>
      </fieldset>
      <label>\u7269\u54C1\u540D\u79F0<input name="item" required maxlength="60" placeholder="\u4F8B\u5982 \u65C5\u884C\u76F8\u673A" value="${ee(i.name)}"></label>
      <label>\u5173\u8054\u7A7A\u95F4\uFF08\u9009\u586B\uFF09
        <select name="spaceId">
          <option value="">\u4E0D\u7ED1\u5B9A\u7A7A\u95F4\u6811</option>
          ${b.map(V=>`<option value="${ee(V.id)}" ${i.spaceId===V.id?"selected":""}>${ee(V.icon)} ${ee(wn(b,V.id))}</option>`).join("")}
        </select>
      </label>
      <label>\u5B58\u653E\u4F4D\u7F6E
        <input name="loc" list="locSuggestions" required maxlength="100" placeholder="\u4F8B\u5982 \u4E66\u623F\u7B2C\u4E8C\u5C42\u62BD\u5C49" value="${ee(i.loc)}">
        <datalist id="locSuggestions">${M.map(V=>`<option value="${ee(V)}">`).join("")}</datalist>
      </label>
      <div class="row">
        <label>\u5206\u7C7B
          <select name="cat">${m.map(V=>`<option ${p===V?"selected":""}>${ee(V)}</option>`).join("")}</select>
        </label>
        <label>\u7269\u54C1\u72B6\u6001
          <select name="status">
            ${Qi.map(V=>`<option value="${V.key}" ${_===V.key?"selected":""}>${V.badge} ${V.label}</option>`).join("")}
          </select>
        </label>
      </div>
      <div id="lentFields" class="row" ${_==="lent"?"":"hidden"}>
        <label>\u501F\u7ED9\u8C01<input name="lentTo" maxlength="40" placeholder="\u4F8B\u5982 \u5C0F\u660E" value="${ee(i.lentTo||"")}"></label>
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
              ${Yh.map(V=>`<option value="${V.value}" ${Number(i.paoMonths||0)===V.value?"selected":""}>${V.label}</option>`).join("")}
            </select>
          </label>
        </div>
        <label>\u5355\u54C1\u63D0\u524D\u63D0\u9192\u5929\u6570\uFF08\u7559\u7A7A\u5219\u8DDF\u968F\u5168\u5C40 ${be.dueThreshold||30} \u5929\uFF09
          <input type="number" name="remindDays" min="1" max="365" placeholder="\u4F8B\u5982 \u98DF\u54C1\u586B 7\u3001\u836F\u54C1\u586B 60" value="${i.remindDays||""}">
        </label>
        <p id="paoPreview" class="scanHelp" style="margin-top:6px"></p>
      </details>
      <details id="moreFields" ${i.qty>1||i.price||i.memo||i.hasExtra?"open":""}>
        <summary>\u66F4\u591A\u4FE1\u606F\uFF08\u6570\u91CF\u3001\u4EF7\u683C\u3001\u5907\u6CE8\u3001\u9644\u56FE\uFF09</summary>
        <div class="row">
          <label>\u6570\u91CF<input type="number" name="qty" min="1" max="9999" value="${i.qty||1}"></label>
          <label>\u4EF7\u683C\uFF08\u5143\uFF09<input type="number" name="price" min="0" step="0.01" placeholder="\u9009\u586B" value="${ee(i.price??"")}"></label>
        </div>
        <label>\u5907\u6CE8<textarea name="memo" rows="2" maxlength="300" placeholder="\u578B\u53F7\u3001\u5E8F\u5217\u53F7\u3001\u4F7F\u7528\u8BF4\u660E\u7B49">${ee(i.memo||"")}</textarea></label>
        <div class="row extraRow">
          <button type="button" class="soft slim" id="pickExtra">${s?"\u66F4\u6362\u9644\u56FE/\u51ED\u8BC1":"\u6DFB\u52A0\u9644\u56FE/\u51ED\u8BC1"}</button>
          <button type="button" class="soft slim danger" id="clearExtra" ${s?"":"hidden"}>\u79FB\u9664\u9644\u56FE</button>
          <img id="extraThumb" class="extraThumb" alt="" ${s?`src="${s}"`:"hidden"}>
        </div>
      </details>
      <p id="formError" class="formError" hidden></p>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u5361\u7247</button>
    </form>`);let v=xe("form"),C=xe("[type=file]"),I=[...document.querySelectorAll(".icons button")],S=new Set(i.id?["item","loc","cat","buy","end"]:i.loc?["loc"]:[]),w=new Set,P=xe("#pick"),U=xe("#photoTools"),B=xe("#status"),$=xe("#choices"),Y=xe("#preview"),X=v.querySelector("[type=submit]"),ie=xe("#dates"),G=xe("#formError"),q=xe("#lentFields"),te=[],ue=V=>{let ne=URL.createObjectURL(V);return te.push(ne),ne};function Te(V){G.textContent=V,G.hidden=!V}function ke(){ie.querySelector("summary").textContent=v.buy.value||v.end.value||v.opened.checked?"\u8D2D\u4E70\u3001\u5230\u671F\u4E0E\u5F00\u5C01\u671F\u9650\uFF08\u9009\u586B\uFF09":"\u6DFB\u52A0\u8D2D\u4E70\u3001\u5230\u671F\u6216\u5F00\u5C01\u671F\u9650\uFF08\u9009\u586B\uFF09";let V=xe("#paoPreview");if(V){let ne=bt({end:v.end.value,opened:v.opened.checked,openedAt:v.openedAt.value,paoMonths:Number(v.paoMonths.value)||0,remindDays:Number(v.remindDays.value)||0},be.dueThreshold||30);ne.date?V.textContent=`\u751F\u6548\u5230\u671F\u65E5\uFF1A${ne.date}\uFF08${ne.source==="pao"?"\u6309\u5F00\u5C01\u671F\u9650\u8F83\u65E9":"\u6309\u5305\u88C5\u5230\u671F"}\uFF09\xB7 \u63D0\u9192\u65E5\uFF1A${ne.remindDate}`:V.textContent=""}}v.opened.onchange=()=>{let V=xe("#paoFields");V.hidden=!v.opened.checked&&!Number(v.paoMonths.value),v.opened.checked&&!v.openedAt.value&&(v.openedAt.value=mt()),v.opened.checked&&!Number(v.paoMonths.value)&&(v.paoMonths.value="12"),ke()},v.openedAt.oninput=v.paoMonths.onchange=v.remindDays.oninput=ke,v.spaceId.onchange=()=>{if(v.spaceId.value){let V=wn(b,v.spaceId.value);V&&(v.loc.value=V,S.add("loc"),w.delete("loc"),v.loc.classList.remove("autofilled"))}},v.status.onchange=()=>{q.hidden=v.status.value!=="lent"};for(let V of["item","loc","cat","buy","end"]){let ne=v.elements.namedItem(V);ne.oninput=ne.onchange=()=>{S.add(V),w.delete(V),ne.classList.remove("autofilled"),Te(""),ke()}}function Ge(V,ne){if(!ne||S.has(V))return;let R=v.elements.namedItem(V);V==="cat"&&!m.includes(ne)||(R.value=ne,w.add(V),R.classList.add("autofilled"),(V==="buy"||V==="end")&&(ie.open=!0,ke()))}function Pe(){for(let V of w){let ne=v.elements.namedItem(V);ne.value=V==="cat"?m.includes("\u5176\u4ED6")?"\u5176\u4ED6":m[0]:"",ne.classList.remove("autofilled")}w.clear(),ke()}ie.open=!!(i.buy||i.end||i.opened||i.paoMonths||i.remindDays),ke();function H(){if(I.forEach((V,ne)=>V.classList.toggle("selected",ne===e&&!t)),U.hidden=!t,P.innerHTML=t?`<img width="32" height="32" style="object-fit:cover;border-radius:6px" src="${t}"> \u66F4\u6362\u7167\u7247`:"\u9009\u62E9\u7167\u7247",!!t){Y.className=v.querySelector("[name=finish]:checked").value,Y.querySelector("img").src=d&&n?n:t;for(let[V,ne]of[...U.querySelectorAll("[data-version]")].entries())ne.disabled=!!V&&!n,ne.setAttribute("aria-pressed",String(!!V===d))}}v.querySelectorAll("[name=finish]").forEach(V=>V.onchange=H),U.querySelectorAll("[data-version]").forEach((V,ne)=>{V.onclick=()=>{d=!!ne,H()}});function Z(){g++,x=!1,f?.abort(),X.disabled=!1,$.replaceChildren(),B.textContent=""}St.onclose=()=>{Z();for(let V of te)URL.revokeObjectURL(V);te.length=0};function ge(V){v.item.value=V.name,v.item.oninput(),S.has("cat")||Ge("cat",V.category)}async function J(V){let ne=g;x=!0,f=new AbortController;let R=f.signal,qe=be.aiConfig?.mode==="cloud"&&!!be.aiConfig?.apiKey;B.textContent=qe?"\u6B63\u5728\u672C\u5730\u62A0\u56FE\u5E76\u8C03\u7528\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u2026\uFF08\u53EF\u5148\u76F4\u63A5\u4FDD\u5B58\uFF09":"\u6B63\u5728\u672C\u673A\u8BC6\u522B\u7269\u54C1\u3001\u4F4D\u7F6E\u548C\u6807\u7B7E\u2026\uFF08\u53EF\u5148\u76F4\u63A5\u4FDD\u5B58\uFF09";let Ne=Vh(V,R),Le=Xh(V,W=>{ne===g&&(W?(o=ts(W),n=o?ue(o):"",u=!0,d=!!n):(o=null,n="",u=!0,d=!1),H())},R),_e=qe?Qh(V,be.aiConfig,m,R):Promise.resolve(null),[et,ye,Fe]=await Promise.allSettled([Le,Ne,_e]);if(ne!==g||R.aborted)return;x=!1;let xt=et.status==="fulfilled"?et.value?.items||[]:[],ht=xt[0],A=ye.status==="fulfilled"?ye.value||{}:{},y=Fe.status==="fulfilled"&&Fe.value?Fe.value:{};Pe(),Ge("item",y.item||A.item||ht?.name),Ge("cat",y.cat||A.cat||ht?.category),Ge("loc",y.loc||A.loc||(et.status==="fulfilled"?et.value?.location:"")),Ge("buy",y.buy||A.buy),Ge("end",y.end||A.end),y.paoMonths&&!v.paoMonths.value&&(v.paoMonths.value=String(y.paoMonths),ie.open=!0,xe("#paoFields").hidden=!1,ke()),y.memo&&!v.memo.value&&(v.memo.value=y.memo);let O=[];qe&&Fe.status==="fulfilled"&&Object.keys(y).length?O.push("\u4E91\u7AEF\u589E\u5F3A\u8BC6\u522B\u5B8C\u6210"):qe&&Fe.status==="rejected"&&O.push("\u4E91\u7AEF\u6682\u4E0D\u53EF\u7528\uFF0C\u5DF2\u56DE\u9000\u672C\u5730\u8BC6\u522B"),w.size&&O.push(`\u5DF2\u81EA\u52A8\u586B\u5199 ${w.size} \u9879\uFF0C\u8BF7\u6838\u5BF9`),v.item.value||O.push("\u8BF7\u624B\u52A8\u586B\u5199\u540D\u79F0"),v.loc.value||O.push("\u8BF7\u624B\u52A8\u586B\u5199\u5B58\u653E\u4F4D\u7F6E"),O.length||O.push("\u5DF2\u4FDD\u7559\u624B\u52A8\u586B\u5199\u7684\u5185\u5BB9"),(et.status==="rejected"||ye.status==="rejected")&&O.push("\u90E8\u5206\u8BC6\u522B\u4E0D\u53EF\u7528"),B.textContent=O.join(" \xB7 "),$.replaceChildren();for(let W of xt){if(v.item.value===W.name)continue;let Q=document.createElement("button");Q.type="button",Q.textContent=W.name,Q.onclick=()=>ge(W),$.append(Q)}}I.forEach((V,ne)=>{V.onclick=()=>{if(Z(),t="",n="",r=null,o=null,a=null,c=!0,u=!0,d=!1,e=ne,C.value="",Pe(),!S.has("cat")){let R=Sn[cl[ne]];m.includes(R)&&(v.cat.value=R)}H()}}),H(),P.onclick=()=>{C.removeAttribute("capture"),C.click()};let he=xe("#snap");he&&(he.onclick=()=>{C.setAttribute("capture","environment"),C.click()}),xe("#retry").onclick=async()=>{if(!t)return;Z();let V=g,ne=new Image;ne.src=t,await ne.decode(),g===V&&J(ne)},xe("#pickExtra").onclick=()=>{let V=document.createElement("input");V.type="file",V.accept="image/*",V.onchange=async()=>{if(V.files?.length)try{let ne=await createImageBitmap(V.files[0]),R=document.createElement("canvas"),qe=Math.min(1,1400/Math.max(ne.width,ne.height));R.width=Math.max(1,Math.round(ne.width*qe)),R.height=Math.max(1,Math.round(ne.height*qe)),R.getContext("2d").drawImage(ne,0,0,R.width,R.height),ne.close(),l=await es(R,"image/webp",.88),s=ue(l),h=!0;let Ne=xe("#extraThumb");Ne.src=s,Ne.hidden=!1,xe("#clearExtra").hidden=!1,xe("#pickExtra").textContent="\u66F4\u6362\u9644\u56FE/\u51ED\u8BC1"}catch{Te("\u65E0\u6CD5\u8BFB\u53D6\u9644\u56FE\uFF0C\u8BF7\u6362\u7528 JPG \u6216 PNG\u3002")}},V.click()},xe("#clearExtra").onclick=()=>{l=null,s="",h=!0,xe("#extraThumb").hidden=!0,xe("#clearExtra").hidden=!0,xe("#pickExtra").textContent="\u6DFB\u52A0\u9644\u56FE/\u51ED\u8BC1"},C.onchange=async()=>{if(!C.files.length)return;Z();let V=g;X.disabled=!0,Te("");try{let ne=await createImageBitmap(C.files[0]);if(V!==g){ne.close();return}let R=document.createElement("canvas"),qe=Math.min(1,1400/Math.max(ne.width,ne.height));if(R.width=Math.max(1,Math.round(ne.width*qe)),R.height=Math.max(1,Math.round(ne.height*qe)),R.getContext("2d").drawImage(ne,0,0,R.width,R.height),ne.close(),r=await es(R,"image/webp",.9),a=await Os(R,420,.85),V!==g)return;t=ue(r),n="",o=null,c=!0,u=!0,d=!1,Pe(),!S.has("cat")&&m.includes("\u5176\u4ED6")&&(v.cat.value="\u5176\u4ED6"),H(),J(R)}catch{Te("\u65E0\u6CD5\u8BFB\u53D6\u7167\u7247\uFF0C\u8BF7\u6362\u7528 JPG\u3001PNG \u6216 WebP \u683C\u5F0F\u3002")}finally{V===g&&(X.disabled=!1),C.value=""}},v.onsubmit=async V=>{V.preventDefault(),Te("");let ne=Object.fromEntries(new FormData(v)),R=String(ne.item||"").trim(),qe=String(ne.loc||"").trim();if(!R||!qe){Te("\u8BF7\u8F93\u5165\u7269\u54C1\u540D\u79F0\u548C\u5B58\u653E\u4F4D\u7F6E");return}if(ne.buy&&ne.end&&ne.buy>ne.end){ie.open=!0,Te("\u5230\u671F\u65E5\u671F\u4E0D\u80FD\u65E9\u4E8E\u8D2D\u4E70\u65E5\u671F");return}if(!i.id){let W=await dl(be.rev);W&&(be=W)}let Ne=i.id||be.next,Le=!!t,_e=!!n,et=!!s,ye=c||u?(i.photoRev||0)+1:i.photoRev||0,Fe=ne.status||"normal",xt=Array.isArray(i.locHistory)?i.locHistory:[],ht=i.id&&i.loc&&i.loc!==qe?[...xt,{from:i.loc,to:qe,at:new Date().toISOString()}].slice(-30):xt,A={id:Ne,k:e,name:R,loc:qe,spaceId:String(ne.spaceId||""),status:Fe,lentTo:Fe==="lent"?String(ne.lentTo||"").trim():"",returnBy:Fe==="lent"?String(ne.returnBy||""):"",locHistory:ht,finish:ne.finish||"prism",cat:ne.cat,buy:ne.buy||"",end:ne.end||"",opened:v.opened.checked,openedAt:v.opened.checked?ne.openedAt||mt():ne.openedAt||"",paoMonths:Math.max(0,Math.round(Number(ne.paoMonths)||0)),remindDays:Math.max(0,Math.round(Number(ne.remindDays)||0)),qty:Math.max(1,Math.round(Number(ne.qty)||1)),price:ne.price!==""?String(ne.price).trim():"",memo:String(ne.memo||"").trim(),fav:!!i.fav,hasPhoto:Le,hasCut:_e,hasExtra:et,useCut:_e&&d,photoRev:ye,demo:!1},y={id:Ne};c&&(y.photo=Le?r:null,y.thumb=Le?a:null),u&&(y.cut=_e?o:null),h&&(y.extra=et?l:null),i.id?(st===0&&!sm(A)||st==="home"&&zt.trim()&&!Rh(A,zt.trim().toLowerCase()))&&(Ln="\u5168\u90E8",vn="\u5168\u90E8\u72B6\u6001",_n="\u5168\u90E8\u4F4D\u7F6E",zt=""):(st!=="spaces"&&(st=0),Ln="\u5168\u90E8",vn="\u5168\u90E8\u72B6\u6001",_n="\u5168\u90E8\u4F4D\u7F6E",zt="");let O=x;Z(),await Et(W=>({...W,next:Math.max(W.next,Ne+1),items:i.id?W.items.map(Q=>Q.id===i.id?A:Q):[A,...W.items]}),i.id?O?"\u5361\u7247\u5DF2\u4FDD\u5B58\uFF08\u8BC6\u522B\u672A\u5B8C\u6210\uFF0C\u53EF\u7A0D\u540E\u91CD\u65B0\u8BC6\u522B\uFF09":"\u5361\u7247\u5DF2\u4FDD\u5B58":"\u2726  \u65B0\u5361\u5DF2\u5165\u518C",{added:!i.id,mediaChanges:y})}}function Eh(i={}){let e=i.repeat||"none";Zi(i.id?"\u7F16\u8F91\u5907\u5FD8":"\u65B0\u5EFA\u5907\u5FD8",`<form>
      <label>\u8BB0\u5F97\u505A\u4EC0\u4E48<input name="task" required maxlength="160" value="${ee(i.text)}"></label>
      <div class="row">
        <label>\u8BA1\u5212\u65F6\u95F4<input type="datetime-local" name="when" value="${i.when||""}"></label>
        <label>\u91CD\u590D\u5468\u671F
          <select name="repeat">
            ${Ps.map(t=>`<option value="${t.key}" ${e===t.key?"selected":""}>${t.label}</option>`).join("")}
          </select>
        </label>
      </div>
      <label>\u5173\u8054\u7269\u54C1
        <select name="link">
          <option value="0">\u4E0D\u5173\u8054</option>
          ${be.items.map(t=>`<option value="${t.id}" ${t.id===i.link?"selected":""}>${ee(t.name)} \xB7 ${ee(t.loc)}</option>`).join("")}
        </select>
      </label>
      <button class="primary wide" type="submit">\u4FDD\u5B58\u5907\u5FD8</button>
    </form>
    ${i.id?'<button class="wide danger" id="del">\u5220\u9664\u5907\u5FD8</button>':""}`),i.id&&(xe("#del").onclick=()=>{let t={...i};Et(n=>({...n,notes:n.notes.filter(s=>s.id!==i.id)}),"\u5DF2\u5220\u9664\u5907\u5FD8",{undoAction:()=>Et(n=>({...n,notes:n.notes.some(s=>s.id===t.id)?n.notes:[t,...n.notes]}),"\u5DF2\u6062\u590D\u5907\u5FD8")})}),xe("form").onsubmit=t=>{t.preventDefault();let n=t.target,s=n.task.value.trim();if(!s)return;let r={id:i.id||Date.now()+Math.floor(Math.random()*1e3),text:s,when:n.when.value,repeat:n.repeat.value||"none",link:Number(n.link.value),done:!!i.done};st=2,Et(o=>({...o,notes:[r,...o.notes.filter(a=>a.id!==r.id)]}),"\u5907\u5FD8\u5DF2\u4FDD\u5B58")}}function Dh(){bl({modal:St,getState:()=>be,openModal:Zi,toast:Dn,onStateReplaced:(i,e)=>{be=i,st="home",Ln="\u5168\u90E8",vn="\u5168\u90E8\u72B6\u6001",_n="\u5168\u90E8\u4F4D\u7F6E",zt="",St.open&&St.close(),ui(),Dn(e)},onMutate:Et})}async function Nh(){if(be)try{let i=await dl(be.rev);if(!i)return;be=i,(!St.open||St.classList.contains("viewer"))&&ui()}catch{}}ld(()=>Nh());window.addEventListener("focus",()=>Nh());document.addEventListener("visibilitychange",()=>{document.hidden||Nh()});document.addEventListener("click",i=>{Ki&&!i.target.closest(".locWrap")&&(Ki=!1,st===0&&be&&Yt());let e=i.target.closest("button");if(!e||!be)return;let t=e.dataset;if(e.id==="add")st===2?Eh():st==="spaces"?Ws({modal:St,getState:()=>be,openModal:Zi,onMutate:Et}):nl();else if(e.id==="clear")Ph(n=>n.demo,{skipConfirm:!1});else if(e.id==="openSettings"||e.id==="settingsBtn")Dh();else if(e.id==="themeBtn"){let s=(document.documentElement.dataset.theme==="dark"?"dark":"light")==="dark"?"light":"dark";Et(r=>({...r,theme:s}),s==="dark"?"\u5DF2\u5207\u6362\u6DF1\u8272\u6A21\u5F0F":"\u5DF2\u5207\u6362\u6D45\u8272\u6A21\u5F0F",{keepModal:!0})}else if(t.page!==void 0)st=t.page==="home"||t.page==="spaces"?t.page:Number(t.page),yn=!1,Ki=!1,_t.clear(),ui();else if(t.filter!==void 0)Ln=t.filter,Yt();else if(t.pick!==void 0){let n=Number(t.pick);_t.has(n)?_t.delete(n):_t.add(n),Yt()}else if(t.show!==void 0)if(yn&&st===0&&!St.open){let n=Number(t.show);_t.has(n)?_t.delete(n):_t.add(n),Yt()}else Lh(Rs(t.show));else if(t.fav!==void 0){ra("light");let n=Number(t.fav);Et(s=>({...s,items:s.items.map(r=>r.id===n?{...r,fav:!r.fav}:r)}),"",{keepModal:!0})}else if(t.markUsed!==void 0){let n=Number(t.markUsed),s=Rs(n)?.status||"normal";Et(r=>({...r,items:r.items.map(o=>o.id===n?{...o,status:"used"}:o)}),"\u5DF2\u6807\u8BB0\u4E3A\u300C\u5DF2\u7528\u5B8C\u300D",{keepModal:!0,undoAction:()=>Et(r=>({...r,items:r.items.map(o=>o.id===n?{...o,status:s}:o)}),"\u5DF2\u64A4\u9500\u72B6\u6001\u4FEE\u6539")})}else if(t.markReturned!==void 0){let n=Number(t.markReturned),s=Rs(n);Et(r=>({...r,items:r.items.map(o=>o.id===n?{...o,status:"normal",lentTo:"",returnBy:""}:o)}),"\u5DF2\u6807\u8BB0\u4E3A\u5F52\u8FD8",{keepModal:!0,undoAction:()=>s?Et(r=>({...r,items:r.items.map(o=>o.id===n?{...o,status:"lent",lentTo:s.lentTo,returnBy:s.returnBy}:o)}),"\u5DF2\u6062\u590D\u501F\u51FA\u72B6\u6001"):null})}else if(t.note!==void 0)Eh(be.notes.find(n=>n.id===Number(t.note)));else if(t.toggle!==void 0){let n=Number(t.toggle),s=be.notes.find(r=>r.id===n);if(s&&!s.done&&s.repeat&&s.repeat!=="none"){let r=Kh(s.when,s.repeat),o=Date.now()+Math.floor(Math.random()*1e3)+1,a={...s,id:o,done:!1,when:r};Et(l=>({...l,notes:[a,...l.notes.map(c=>c.id===n?{...c,done:!0}:c)]}),`\u5DF2\u5B8C\u6210\uFF0C\u5DF2\u751F\u6210\u4E0B\u6B21\u91CD\u590D\u5907\u5FD8\uFF08${r.replace("T"," ")}\uFF09`,{keepModal:!0,undoAction:()=>Et(l=>({...l,notes:l.notes.filter(c=>c.id!==o).map(c=>c.id===n?{...c,done:!1}:c)}),"\u5DF2\u64A4\u9500\u672C\u6B21\u5B8C\u6210")})}else Et(r=>({...r,notes:r.notes.map(o=>o.id===n?{...o,done:!o.done}:o)}),"",{keepModal:!0})}});var em=mt();setInterval(()=>{be&&(mt()!==em&&(em=mt(),ui()),vl(be))},3e4);ud().then(i=>{be=i;let e=new URLSearchParams(location.search),t=e.get("page");t==="spaces"||t==="home"?st=t:(t==="0"||t==="1"||t==="2")&&(st=Number(t)),ui(),e.get("action")==="add"&&nl(),Rd(),$r(be)}).catch(()=>{tm.textContent="\u8BF7\u5141\u8BB8\u6D4F\u89C8\u5668\u4F7F\u7528\u672C\u5730\u5B58\u50A8\u540E\u91CD\u8BD5"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

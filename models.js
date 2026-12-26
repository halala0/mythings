import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
let renderer,scene,cam,root
const dark=0x252334, silver=0xb7bfd1,ivory=0xfff5eb, pink=0xff8398, blue=0x5762db,gold=0xe9ab59
function make(k){
 root=new T.Group()
 const group=(x=0,y=0,z=0,p=root)=>{let g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
 function mesh(geo,c,x,y,z,p=root,m=.15){
 let o=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.32,metalness:m}));p.add(o);o.position.set(x,y,z);return o}
 let box=(w,h,d,r,c,x=0,y=0,z=0,p,m)=>mesh(new RoundedBoxGeometry(w,h,d,5,r),c,x,y,z,p,m)
 let cyl=(r,h,c,x=0,y=0,z=0,p,m)=>mesh(new T.CylinderGeometry(r,r,h,64),c,x,y,z,p,m)
 let disc=(...a)=>{let o=cyl(...a);o.rotation.x=Math.PI/2;return o}
 let arc=(r,t,c,x,y,z,p,len=Math.PI*2)=>mesh(new T.TorusGeometry(r,t,20,80,len),c,x,y,z,p)
 if(k===0){
 arc(1,.119,dark,0,.2,0,root,Math.PI)
 arc(1,.117,silver,0,.27,0,root,Math.PI)
 for(let s of [-1,1]){
 cyl(.079,.68,silver,s,.01,0)
 let g=group(s,-.56,0);g.rotation.z=s*.23
 box(.42,1.3,1.04,.205,silver,0,0,0,g,.62)
 box(.38,1.22,1,.18,dark,-s*.31,0,0,g)
 box(.12,.81,.62,.06,0x11101a,-s*.5,0,0,g)
 cyl(.09,.1,dark,0,.65,.23,g)}
 }else if(k===1){
 box(2.85,1.66,1.2,.31,0xf28a88,0,-.31)
 box(2.9,.34,1.24,.14,0xffbbad,0,.23)
 box(.92,.35,.64,.09,ivory,0,.01,.61)
 cyl(.45,.58,0xffc2b4,0,.62);cyl(.49,.12,gold,0,.88,0,root,.8)
 box(1.19,.67,.95,.2,0x63343e,0,1.27)
 }else if(k===2){
 box(3.1,1.94,1.25,.25,dark)
 box(3.13,.47,1.28,.12,silver,0,.72,0,root,.7)
 box(1,.45,.96,.08,silver,0,1)
 cyl(.22,.22,dark,-1,1.04);cyl(.15,.13,0xff6945,1,1)
 disc(.76,.64,0x181727,.13,-.05,.84)
 disc(.72,.11,silver,.13,-.05,1.13)
 disc(.69,.17,dark,.13,-.05,1.23)
 disc(.53,.05,0x090818,.13,-.05,1.33)
 disc(.39,.04,0x26336b,.13,-.05,1.37,root,.75)
 disc(.11,.02,0x727cc5,-.01,.08,1.4)
 box(.49,.23,.08,.04,ivory,.99,.72,.65)
 }else if(k===3){
 box(2.96,1.26,.91,.42,ivory,0,.18)
 for(let s of [-1,1]){
 box(.87,1.78,.92,.4,ivory,s*1.13,-.17).rotation.z=s*.36
 disc(.23,.22,dark,s*.47,-.18,.49)
 disc(.18,.06,0x424254,s*.47,-.18,.61)}
 box(.6,.17,.14,.05,dark,-.99,.35,.49);box(.17,.59,.14,.05,dark,-.99,.35,.49)
 ;[pink,blue,gold,0x40be93].forEach((c,i)=>disc(.115,.15,c,.97+.22*Math.cos(i*1.57),.35+.22*Math.sin(i*1.57),.49))
 box(.75,.43,.1,.05,dark,0,.52,.45)
 }else if(k===4){
 box(1.28,3.4,.51,.24,0xf5853c)
 box(1.95,2.11,.8,.45,silver,0,0,.21,root,.65)
 box(1.8,1.96,.39,.19,0x141221,0,0,.49)
 arc(.65,.066,pink,0,0,.7,root,5.3);arc(.46,.067,0xc1f144,0,0,.7,root,4.6);arc(.27,.069,0x60ddff,0,0,.7,root,3.6)
 cyl(.18,.19,silver,1,.35,.19).rotation.z=1.57
 }else if(k===5){
 for(let s of [-1,1]){
 let g=group(s*.42,s*.29,0);g.rotation.z=-.61
 arc(.55,.125,s<0?gold:silver,0,.73,0,g)
 box(.31,1.47,.21,.08,s<0?gold:silver,0,-.49,0,g,.68)
 for(let i=0;i<3;i++)box(.31,.19,.21,.03,s<0?gold:silver,.14,-.61-i*.26,0,g)}
 }else if(k===6){
 box(2,2.48,1.2,.54,0x537965)
 arc(.34,.084,dark,0,1.19,0,root,3.14)
 box(1.68,1.09,.69,.27,0x7e9981,0,-.54,.51)
 box(1.43,.06,.1,.03,dark,0,-.28,.85)
 box(.5,.34,.1,.03,0xcc8852,0,.61,.6)
 for(let s of [-1,1])box(.32,2.1,.61,.15,dark,s*.57,.01,-.6)
 }else{
 cyl(.93,1.94,ivory,0,-.25);cyl(.72,.45,ivory,0,.73);cyl(.88,.58,blue,0,1.06)
 cyl(.94,1.21,0xb1ceff,0,-.25)
 box(.76,.26,.12,.04,blue,0,-.25,.94);box(.26,.76,.12,.04,blue,0,-.25,.94)
 }
 root.rotation.set(.18,[-.65,-.39,-.46,.38,-.5,.35,-.48,-.37][k],[-.16,.12,.09,-.17,-.21,.1,.09,-.18][k])
 let bounds=new T.Box3().setFromObject(root,true),size=bounds.getSize(new T.Vector3())
 let wrap=new T.Group();wrap.add(root);root.position.sub(bounds.getCenter(new T.Vector3()));wrap.scale.setScalar(3.48/Math.max(size.x,size.y));return wrap
}
export function model(k,generated){
 if(!renderer){
 renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
 renderer.setSize(600,600,false);scene=new T.Scene()
 scene.environment=new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment()).texture
 scene.environmentIntensity=.85
 cam=new T.OrthographicCamera(-2,2,2,-2,.1,40);cam.position.z=10
 let light=new T.DirectionalLight(0xfff5ed,1.7);light.position.set(-4,6,5);scene.add(light)}
 if(scene.children.length>1){let a=scene.children[1];a.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});scene.remove(a)}
 const obj=generated||make(k);scene.add(obj)
 const draw=(x=0,y=0)=>{obj.rotation.set(y,x,0);renderer.render(scene,cam)}
 draw();return {canvas:renderer.domElement,draw}
}
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
export async function reconstructed(bytes){
 const {scene:mesh}=await new GLTFLoader().parseAsync(bytes,'')
 const bounds=new T.Box3().setFromObject(mesh)
 const size=bounds.getSize(new T.Vector3())
 mesh.position.sub(bounds.getCenter(new T.Vector3()))
 mesh.traverse(obj=>{
  if(!obj.isMesh)return
  obj.geometry.computeVertexNormals()
  obj.material.dispose()
  obj.material=new T.MeshStandardMaterial({vertexColors:true,roughness:1,color:0xc3c3c3,envMapIntensity:.55,metalness:0,side:T.DoubleSide})
 })
 const pivot=new T.Group()
 pivot.add(mesh)
 pivot.scale.setScalar(3.36/Math.max(size.x,size.y,size.z))
 return model(0,pivot)
}


const fs=require('fs'),crypto=require('crypto')
const dist='node_modules/onnxruntime-web/dist/'
function model(name,hash){
 const data=fs.readFileSync('ai/'+name+'.onnx')
 if(crypto.createHash('sha256').update(data).digest('hex')!==hash)throw Error(name+' checksum mismatch')
 return data.toString('base64')
}
const resources={
 seg:model('segment','309c8469258dda742793dce0ebea8e6dd393174f89934733ecc8b14c76f4ddd8'),
 cls:model('classify','c0c3f76d93fa3fd6580652a45618618a220fced18babf65774ed169de0432ad5'),
 wasm:fs.readFileSync(dist+'ort-wasm-simd-threaded.wasm','base64'),
 mjs:fs.readFileSync(dist+'ort-wasm-simd-threaded.mjs','utf8')
}
const source=[fs.readFileSync(dist+'ort.wasm.min.js','utf8'),'const assets='+JSON.stringify(resources),fs.readFileSync('ai/worker.js','utf8')].join('\n')
fs.writeFileSync('ai/offline.js','window.mythingsWorker=new Blob(['+JSON.stringify(source)+'],{type:"text/javascript"})')

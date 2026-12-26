const fs=require('fs'),zlib=require('zlib')
const languages={}
for(const lang of ['chi_sim','eng']){
 const path='node_modules/@tesseract.js-data/'+lang+'/4.0.0_best_int/'+lang+'.traineddata.gz'
 languages[lang]=zlib.gunzipSync(fs.readFileSync(path)).toString('base64')
}
const code=[fs.readFileSync('node_modules/tesseract.js-core/tesseract-core-lstm.wasm.js','utf8'),
 'const languages='+JSON.stringify(languages),fs.readFileSync('ai/text-worker.js','utf8')].join('\n')
fs.writeFileSync('ai/text.js','window.textWorker=new Blob(['+JSON.stringify(code)+'],{type:"text/javascript"})')

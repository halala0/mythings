self.onmessage=async({data})=>{
 try{
  const mod=await TesseractCore()
  for(const [lang,encoded] of Object.entries(languages)){
   const raw=atob(encoded),buf=new Uint8Array(raw.length)
   for(let i=0;i<raw.length;i++)buf[i]=raw.charCodeAt(i)
   mod.FS.writeFile('/'+lang+'.traineddata',buf)
  }
  const api=new mod.TessBaseAPI()
  if(api.Init(null,'chi_sim+eng',1,null)<0)throw Error('Language initialization failed')
  mod.FS.writeFile('/input',new Uint8Array(data))
  api.SetVariable('tessedit_pageseg_mode','6')
  if(api.SetImageFile(1,0)===1)throw Error('Image read failed')
  self.postMessage({text:api.GetUTF8Text()})
 }catch(error){self.postMessage({error:String(error)})}
}

export async function media(key,blob){
 const db=await new Promise((resolve,reject)=>{
  const req=indexedDB.open('laidanla-video',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('clips')
  req.onerror=()=>reject(req.error)
  req.onsuccess=()=>resolve(req.result)
 })
 try{
  return await new Promise((resolve,reject)=>{
   const tx=db.transaction('clips',blob?'readwrite':'readonly')
   const store=tx.objectStore('clips')
   const req=blob?store.put(blob,key):store.get(key)
   tx.oncomplete=()=>resolve(req.result)
   tx.onabort=()=>reject(tx.error)
  })
 }finally{db.close()}
}

export async function film(canvas,source,lines,progress,signal){
 const img=new Image()
 img.src=source
 await img.decode()
 const ctx=canvas.getContext('2d')
 const mimeType=['video/mp4;codecs=avc1.420028','video/mp4'].find(t=>MediaRecorder.isTypeSupported(t))
 if(!mimeType)throw Error('MP4')
 const stream=canvas.captureStream(25)
 try{
  const recorder=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:5000000})
  const parts=[]
  return await new Promise((resolve,reject)=>{
   let frame
   recorder.ondataavailable=e=>parts.push(e.data)
   recorder.onstop=()=>resolve(new Blob(parts,{type:'video/mp4'}))
   recorder.onerror=e=>{cancelAnimationFrame(frame);reject(e.error)}
   signal.onabort=()=>{cancelAnimationFrame(frame);reject(Error('cancel'));if(recorder.state==='recording')recorder.stop()}
   const start=performance.now()
   function paint(){
    const t=Math.min(14.999,(performance.now()-start)/1000)
    const i=Math.floor(t/5),phase=t/5-i
    const [zoom,x,y]=[[2.15,.28,0],[2.35,.54,.94],[1.09,.85,.5]][i]
    const w=1920*(zoom+(i===2?-1:1)*phase*.08),h=w*img.height/img.width
    ctx.drawImage(img,(1920-w)*x,(1080-h)*y,w,h)
    const shade=ctx.createLinearGradient(0,560,0,1080)
    shade.addColorStop(0,'transparent');shade.addColorStop(1,'#031b16cc')
    ctx.fillStyle=shade;ctx.fillRect(0,560,1920,520)
    ctx.fillStyle='#fff';ctx.globalAlpha=Math.min(1,phase*12,(1-phase)*12)
    ctx.font='60px serif';ctx.textAlign='center';ctx.fillText(lines[i],960,945,1660);ctx.globalAlpha=1
    progress(Math.floor(t/15*100))
    if(performance.now()-start>=15150)recorder.stop()
    else frame=requestAnimationFrame(paint)
   }
   recorder.start();paint()
  })
 }finally{stream.getTracks().forEach(t=>t.stop())}
}

// Classic worker. Only fetch same-origin data for the prewritten atlas.
;(() => {
  async function unpack(name) {
    const response=await fetch(name+'.bin')
    if(!response.ok)throw new Error('Missing synthesis asset: '+name)
    const raw=response.body.pipeThrough(new DecompressionStream('gzip'))
    return new Uint8Array(await new Response(raw).arrayBuffer())
  }
  async function boot(){
    const [wasmBinary,voice,matrix,lex]=await Promise.all(['wasm','mei','matrix','dictionary'].map(unpack))
    await new Promise((resolve,reject)=>{
      self.Module={noInitialRun:true,noExitRuntime:true,wasmBinary,onRuntimeInitialized:resolve,onAbort:reject}
      importScripts('engine.js')
    })
    FS.writeFile('/v.htsvoice',voice)
    FS.mkdir('/lex')
    FS.writeFile('/lex/matrix.bin',matrix)
    const lengths=new DataView(lex.buffer)
    let offset=0
    for(const file of ['char.bin','unk.dic','sys.dic']){
      const length=lengths.getUint32(offset,true)
      offset+=4
      FS.writeFile('/lex/'+file,lex.subarray(offset,offset+length))
      offset+=length
    }
    if(offset!==lex.length)throw new Error('Invalid dictionary')
  }
  function synthesize(text,rate){
    const before=stackSave()
    try{
      FS.writeFile('/in.txt',text+'\n')
      callMain(['-x','/lex','-m','/v.htsvoice','-r',String(rate),'-ow','/out.wav','/in.txt'])
      const wav=FS.readFile('/out.wav')
      if(wav.byteLength<46||wav[0]!==82||wav[1]!==73)throw new Error('Empty wave')
      return wav.buffer
    }finally{
      stackRestore(before)
      try{FS.unlink('/out.wav')}catch{}
    }
  }
  let ready
  self.onmessage=async ({data:{id,text,rate}})=>{
    try{
      if(typeof text!=='string'||!text.trim()||text.length>150||!(rate>=0.65&&rate<=2))throw new Error('Invalid input')
      await (ready??=boot())
      const wave=synthesize(text,rate)
      self.postMessage({id,wave},[wave])
    }catch(e){self.postMessage({id,error:String(e)})}
  }
})()

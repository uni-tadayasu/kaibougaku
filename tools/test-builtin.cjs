const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const dir=path.join(__dirname,'../voice')
const env={console,TextEncoder,TextDecoder,DecompressionStream,Response,WebAssembly,performance,setTimeout,clearTimeout,location:{href:'https://example.com/voice/worker.js'},fetch:async f=>new Response(fs.readFileSync(path.join(dir,f)))}
env.self=env;env.importScripts=file=>vm.runInContext(fs.readFileSync(path.join(dir,file),'utf8'),env)
vm.createContext(env)
env.importScripts('worker.js')
// Test the production worker and dictionary with real PCM output, without sound hardware.
global.window={atlas:[],guides:[],sources:[]}
for(const f of ['data/cranial','data/shoulder','data/torso','data/arms','data/hip','data/legs','data/guide','summaries','model','readings','speech']) require('../'+f)
const {book,spoken}=window
const names=book.all.map(m=>spoken.script(m)[0].text)
const texts=[...names,spoken.script(book.byId.get('trapezius'),'simple')[2].text,'英語名。Trapezius。','参考文献。PubMed。',names[0]]
let seconds=0,peak=0,first
;(async()=>{
  for(const [id,text] of texts.entries()){
    let answer
    env.postMessage=m=>{answer=m}
    await env.onmessage({data:{id,text,rate:id===187?0.65:1}})
    if(answer.error)throw new Error(text+' '+answer.error)
    const wav=Buffer.from(answer.wave)
    if(wav.readUInt32LE(24)!==48000||wav.readUInt16LE(34)!==16)throw Error('Expected 48kHz 16-bit audio')
    const duration=(wav.length-44)/96000
    let sum=0
    for(let i=44;i<wav.length-1;i+=2)sum+=Math.abs(wav.readInt16LE(i))
    if(sum<10000||duration<0.1)throw Error('Silent segment '+text)
    seconds+=duration
    if(id===0)first=duration
    if(id===texts.length-1&&first!==duration)throw Error('Duration changed between repeated segments')
    peak=Math.max(peak,env.HEAPU8.length)
  }
  console.log('Synthesized',names.length,'headings plus spoken samples.',Math.round(seconds),'seconds of audio. Peak WASM memory',Math.ceil(peak/1048576),'MiB')
})().catch(e=>{console.error(e);process.exitCode=1})

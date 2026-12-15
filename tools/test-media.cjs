'use strict'
// Exercise the browser's Audio Session API without changing any real audio device.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
global.window={atlas:[],guides:[],sources:[]}
for(const f of ['data/cranial','data/shoulder','data/torso','data/arms','data/hip','data/legs','data/guide','summaries','model','readings'])require('../'+f)
const code=fs.readFileSync(require.resolve('../speech.js'),'utf8')

function setup(support,initial){
  let type=initial,active=null,atSpeak=null
  const navigator={userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148',platform:'iPhone',maxTouchPoints:5}
  if(support!=='missing')navigator.audioSession={
    get type(){return type},
    set type(value){
      if(support==='denied')throw new Error('Audio session not writable')
      type=value
    }
  }
  const synth={
    getVoices:()=>[{lang:'ja-JP',voiceURI:'ja',default:true}],
    cancel(){active=null},
    speak(utterance){atSpeak=type;active=utterance;utterance.onstart?.()}
  }
  const context={...window,navigator,speechSynthesis:synth,
    SpeechSynthesisUtterance:class{constructor(text){this.text=text}},
    setTimeout:()=>1,clearTimeout:()=>{}}
  context.window=context
  vm.runInNewContext(code,context,{filename:'speech.js'})
  const reader=context.spoken.create({read:(k,d)=>d,save(){},receive(){}})
  function expect(status){
    const playing=status==='playing'
    const wanted=playing&&support==='enabled'?'playback':initial
    assert.equal(reader.current().status,status)
    assert.equal(type,wanted,'session type while '+status)
    assert.equal(Boolean(active),playing)
    if(playing)assert.equal(atSpeak,wanted,'set session before speaking')
  }
  function finish(error){
    const current=active
    active=null
    if(error)current.onerror({error})
    else current.onend()
  }
  return {reader,expect,finish}
}

for(const mode of ['full','simple']){
  for(const [support,initial] of [['enabled','auto'],['enabled','ambient'],['enabled','playback'],['missing','auto'],['denied','auto']]){
    const {reader,expect,finish}=setup(support,initial)
    const request={id:'trapezius',mode}
    expect('idle')
    reader.start(request)
    expect('playing')
    finish()
    expect('playing')
    reader.toggle()
    expect('paused')
    reader.toggle()
    expect('playing')
    reader.stop()
    expect('idle')
    reader.start(request)
    expect('playing')
    finish('audio-busy')
    expect('error')
    reader.toggle()
    expect('playing')
    const count=reader.current().length
    assert(count>1)
    for(let i=0;i<count;i++){
      assert.equal(reader.current().position,i)
      expect('playing')
      finish()
    }
    expect('idle')
  }
}
console.log('Full and summary media sessions passed: playback, pause, resume, stop, error, completion, unavailable and read-only API')

// Simulate mobile media playback with a Japanese system voice also available.
// Verify gesture timing, normal completion, stale callbacks, and a blocked first play.
const settle=()=>new Promise(resolve=>setImmediate(resolve))
async function testMedia({agent,platform,touch,mobile,denyOnce=false}){
  const navigator={userAgent:agent,platform,maxTouchPoints:touch,audioSession:{type:'auto'}}
  const used=[],live=new Set(),players=[]
  let seq=0,denied=denyOnce,nativeCalls=0
  class FakeAudio{
    constructor(){players.push(this);this.duration=1;this.ended=false}
    setAttribute(){}
    removeAttribute(){this.src=''}
    load(){}
    play(){
      this.ended=false
      assert.equal(navigator.audioSession.type,'playback')
      used.push(this.src)
      if(denied&&this.src.startsWith('blob:')){
        denied=false
        return Promise.reject(Object.assign(new Error('test interruption'),{name:'NotAllowedError'}))
      }
      return Promise.resolve()
    }
    pause(){}
    finish(){this.ended=true;this.onended()}
  }
  class FakeWorker{
    postMessage({id}){queueMicrotask(()=>this.onmessage({data:{id,wave:new ArrayBuffer(1024)}}))}
    terminate(){}
  }
  class FakeURL extends URL{
    static createObjectURL(blob){
      assert.equal(blob.type,'audio/wav')
      const url='blob:'+ ++seq
      live.add(url)
      return url
    }
    static revokeObjectURL(url){assert(live.delete(url))}
  }
  const context={...window,navigator,Audio:FakeAudio,Worker:FakeWorker,URL:FakeURL,Blob,WebAssembly,DecompressionStream,
    speechSynthesis:{getVoices:()=>[{lang:'ja-JP',voiceURI:'ja',default:true}],cancel(){},speak(u){nativeCalls++;u.onstart()}},
    SpeechSynthesisUtterance:class{},setTimeout:()=>1,clearTimeout(){}}
  context.window=context
  vm.runInNewContext(code,context,{filename:'speech.js'})
  const store={speech:{voice:'ja'}}
  const reader=context.spoken.create({read:(k,d)=>store[k]??d,save(k,v){store[k]=v},receive(){}})
  assert.equal(reader.preferences.media,mobile)
  assert.equal(used.length,0)
  if(!mobile)reader.configure({media:true})
  reader.start({id:'trapezius',mode:'simple'})
  assert.equal(nativeCalls,0)
  assert.match(used[0],/^data:audio\/wav/)
  await settle()
  if(denyOnce){
    assert.equal(reader.current().status,'error')
    assert.equal(store.resume,undefined)
    assert.equal(navigator.audioSession.type,'auto')
    const count=used.length
    reader.toggle()
    assert.equal(used.length,count+1,'retry must run synchronously in the next user gesture')
    await settle()
  }
  assert.equal(store.resume.position,0)
  const audio=players[0]
  const stale=audio.onended
  audio.finish()
  await settle()
  assert.equal(store.resume.position,1)
  assert.equal(players.length,1)
  reader.toggle()
  assert.equal(live.size,0)
  stale()
  assert.equal(reader.current().status,'paused')
  reader.toggle()
  await settle()
  reader.seek(reader.current().length-1)
  await settle()
  audio.finish()
  assert.equal(reader.current().status,'idle')
  assert.equal(live.size,0)
  assert.equal(navigator.audioSession.type,'auto')
  reader.configure({media:false})
  reader.start({id:'trapezius'})
  assert.equal(nativeCalls,1)
  reader.stop()
}
;(async()=>{
  await testMedia({agent:'Mozilla/5.0 (iPhone)',platform:'iPhone',touch:5,mobile:true,denyOnce:true})
  await testMedia({agent:'Mozilla/5.0 (Macintosh)',platform:'MacIntel',touch:5,mobile:true})
  await testMedia({agent:'Mozilla/5.0 (Linux; Android 14)',platform:'Linux',touch:5,mobile:true})
  await testMedia({agent:'Mozilla/5.0 (Windows NT 10.0)',platform:'Win32',touch:0,mobile:false})
  console.log('Mobile defaults, synchronous media activation/retry, URL cleanup, pause/seek/resume, native voice selection passed')
})().catch(e=>{console.error(e);process.exitCode=1})

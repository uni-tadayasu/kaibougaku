'use strict'
;(() => {
const {atlas,summaries,readings,book}=window
const {all,fields,byId,regions,citations,esc}=book
const dictionary={...readings,停止:'ていし',関連痛:'かんれんつう',索状硬結:'さくじょうこうけつ',起始:'きし',支配神経:'しはいしんけい',下腿:'かたい',浅層:'せんそう',骨盤底:'こつばんてい',胸椎:'きょうつい',大腿:'だいたい',肩甲帯:'けんこうたい',足趾:'そくし'}
for(const m of atlas)dictionary[m.name]=m.kana
const special=new RegExp(Object.keys(dictionary).sort((a,b)=>b.length-a.length).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'gu')
const letters={C:'シー',T:'ティー',S:'エス',L:'エル',V:'ブイ',MP:'エムピー',DIP:'ディーアイピー',PIP:'ピーアイピー',IP:'アイピー',CM:'シーエム',ATP:'エーティーピー',VII:'なな',XI:'じゅういち',XII:'じゅうに'}
function pronounce(s){
  return s.replace(/119番/g,'いちいちきゅうばん').replace(/(\d+)\/(\d+)/g,'$2ぶんの$1')
    .replace(/[〜～]/g,'から').replace(/(\d)[–](?=[CTLSV\d])/g,'$1から')
    .replace(/\b(?:XII|XI|VII|PIP|DIP|IP|MP|CM|ATP)\b|[CTLSV](?=\d)/g,x=>letters[x])
    .replace(special,t=>dictionary[t])
}
// Keep each utterance short and reuse the exact same segments for highlighting.
function split(s){
  const pieces=[]
  for(const sentence of s.match(/[^。！？]*[。！？]|[^。！？]+$/gu)||[]){
    let rest=sentence
    while(rest.length>54){
      const prefix=rest.slice(0,51)
      const pos=Math.max(prefix.lastIndexOf('、'),prefix.lastIndexOf('。'),prefix.lastIndexOf('）'),prefix.lastIndexOf(' '))+1
      const size=pos>13?pos:48
      pieces.push(rest.slice(0,size));rest=rest.slice(size)
    }
    if(rest)pieces.push(rest)
  }
  return pieces
}
function markup(key,text){
  return split(text).map((v,n)=>`<span data-read="${key}-${n}">${esc(v)}</span>`).join('')
}
function script(m,mode='full',refs=false){
  const cues=[]
  const add=(tab,key,title,text)=>split(text).forEach((s,i)=>cues.push({tab,key:key+'-'+i,label:title,text:pronounce((i===0&&title?title+'。':'')+s)}))
  const start=m.group?'guide':'basic'
  const header=m.group?m.name:`${m.name}。${regions[m.region]}、${m.depth}。`
  add(start,'title','',header)
  if(!m.group&&mode==='full')add(start,'english','英語名',m.en+'。')
  if(mode==='simple'){
    summaries[m.id].forEach((s,i)=>add(start,'sum'+i,m.group?'':['働き','周りの組織','痛みと注意'][i],s))
  }else if(m.group){
    add(start,'lead','',m.lead)
    m.blocks.forEach(([title,s],i)=>add(start,'block'+i,title,s))
    add(start,'related','図鑑で読み比べる',m.related.join('、')+'。')
  }else{
    for(const [key,title,tab] of fields)add(tab,key,title,m[key])
  }
  if(refs&&mode==='full')m.refs.forEach((url,i)=>{
    const s=citations.get(url)
    add(m.group?'guide':'point','ref'+i,'参考文献'+(i+1),s.title+'。'+s.publisher+'。')
  })
  return cues
}
function playlist(id,scope){
  const m=byId.get(id)
  if(!m)throw new Error('Unknown article')
  if(scope==='book')return all
  if(scope==='onward')return all.slice(all.indexOf(m))
  if(scope==='section')return all.filter(v=>m.group?v.group===m.group:v.region===m.region)
  return [m]
}
const rates=[0.65,0.8,0.9,1,1.1,1.25,1.5,1.75,2]
// Lazy, local fallback. The worker, voice and dictionary are loaded on demand.
// Keep only the active phrase and its successor, even for a full-book session.
const localID='kaibo:mei'
function localVoice(){
  const Context=window.AudioContext||window.webkitAudioContext
  if(!(Context&&window.Worker&&window.WebAssembly&&window.DecompressionStream))return null
  let audio=null,source=null,worker=null,id=0,version=0
  const pending=new Map(),buffers=new Map()
  function cancel(){
    version++
    if(source){source.onended=null;source.stop();source.disconnect();source=null}
  }
  function release(){
    cancel()
    worker?.terminate()
    worker=null
    for(const {reject} of pending.values())reject(new Error('stopped'))
    pending.clear();buffers.clear()
    if(audio){audio.close().catch(()=>{});audio=null}
  }
  function open(){
    if(!worker){
      worker=new window.Worker(new URL('voice/worker.js',book.root))
      worker.onmessage=({data})=>{
        const waiting=pending.get(data.id)
        if(!waiting)return
        pending.delete(data.id)
        if(data.error)waiting.reject(new Error(data.error))
        else waiting.resolve(data.wave)
      }
      worker.onerror=()=>{
        worker?.terminate();worker=null
        for(const {reject} of pending.values())reject(new Error('worker failed'))
        pending.clear();buffers.clear()
      }
    }
  }
  function prepare(text,rate){
    const key=rate+'|'+text
    let result=buffers.get(key)
    if(result)return result
    const ctx=audio
    result=new Promise((resolve,reject)=>{
      open()
      const seq=++id
      pending.set(seq,{resolve,reject})
      worker.postMessage({id:seq,text,rate})
    }).then(wave=>ctx.decodeAudioData(wave))
    buffers.set(key,result)
    if(buffers.size>2)buffers.delete(buffers.keys().next().value)
    result.catch(()=>{if(buffers.get(key)===result)buffers.delete(key)})
    return result
  }
  async function play({text,rate,next,start,end}){
    cancel()
    const v=version
    const ctx=audio??=new Context()
    const resume=ctx.state==='running'?Promise.resolve():ctx.resume()
    const [buffer]=await Promise.all([prepare(text,rate),resume])
    if(v!==version)return
    const node=source=ctx.createBufferSource()
    node.buffer=buffer
    node.connect(ctx.destination)
    node.onended=()=>{
      node.disconnect()
      if(v!==version)return
      source=null;end()
    }
    node.start()
    start(buffer.duration)
    if(next&&v===version)prepare(next,rate)
  }
  return {cancel,release,play}
}
function create({receive,read,save}){
  const synth=window.speechSynthesis
  const native=Boolean(synth&&window.SpeechSynthesisUtterance)
  const local=localVoice()
  const available=native||Boolean(local)
  function voices(){
    try{return native?synth.getVoices().filter(v=>/^ja(?:[-_]|$)/i.test(v.lang)):[]}
    catch{return []}
  }
  const preferences={rate:1,voice:'',follow:true,refs:false,...read('speech',{})}
  if(!rates.includes(preferences.rate))preferences.rate=1
  let started=false,localMode=false,loading=false
  let status='idle',request=null,queue=[],at=0,cues=[],position=0,token=0,utterance=null,timer=null,issue=''
  const current=()=>({status,request,localMode,loading,m:queue[at],at,position,cue:cues[position],total:queue.length,length:cues.length,issue})
  const publish=(move=false)=>receive(current(),move)
  const persist=()=>{if(started&&request)save('resume',{...request,at,position})}
  function abort(){
    token++
    clearTimeout(timer)
    if(utterance){utterance.onstart=utterance.onend=utterance.onerror=null;utterance=null}
    loading=false
    local?.cancel()
    if(native)try{synth.cancel()}catch{}
  }
  function stop(completed=false){
    if(status==='idle')return
    if(completed&&started)save('resume',null)
    else persist()
    abort()
    local?.release();started=false;localMode=false
    status='idle';issue='';request=null;queue=[];cues=[];position=at=0
    publish()
  }
  function fail(type){
    abort();local?.release();status='error'
    const errors={
      'local-error':'内蔵音声を準備できませんでした。通信状態を確認して再試行するか、設定から端末の音声を選んでください。',
      'not-allowed':'ブラウザで音声再生が許可されていません。再生をもう一度押してください。',
      'network':'音声の取得に失敗しました。接続を確認するか、端末内の音声を選択してください。',
      'voice-unavailable':'選択した音声が見つかりません。設定から「日本語・自動選択」を選び直してください。',
      'language-unavailable':'日本語音声が見つかりません。端末の読み上げ設定で日本語音声を追加し、再度お試しください。',
      'audio-busy':'音声出力を使用できません。ほかの音声を止めて再試行してください。',
      'unsupported':'このブラウザでは音声合成を使用できません。Safari、Chrome、Edgeのいずれかでお試しください。',
      'timeout':'音声が応答しませんでした。設定で日本語音声を選び直してください。'
    }
    issue=errors[type]||'日本語の音声を再生できません。端末の読み上げ設定で日本語音声を追加するか、別のブラウザでお試しください。'
    publish()
  }
  function refresh(){
    cues=script(queue[at],request.mode,request.refs)
    position=Math.max(0,Math.min(cues.length-1,Number.isSafeInteger(position)?position:0))
  }
  function move(delta,manual=false){
    if(status==='idle')return
    if(position+delta<0){
      if(at>0){at--;refresh();position=cues.length-1}
      else position=0
    }else if(position+delta>=cues.length){
      if(at+1===queue.length){stop(true);return}
      at++;position=0;refresh()
    }else position+=delta
    if(manual)abort()
    if(status==='playing')say()
    else {persist();publish(true)}
  }
  function say(){
    if(!available)return fail('unsupported')
    clearTimeout(timer)
    const serial=++token
    const text=cues[position].text,rate=preferences.rate
    const list=voices()
    const selected=list.find(v=>v.voiceURI===preferences.voice)
    const useLocal=local&&(!native||preferences.voice===localID||localMode||!list.length)
    status='playing';issue=''
    const watch=(ms,callback)=>{
      clearTimeout(timer)
      timer=setTimeout(()=>{if(serial===token)callback()},ms)
    }
    function begin(duration){
      if(serial!==token)return
      started=true
      persist()
      if(loading){loading=false;publish()}
      watch(duration?duration*1000+10000:Math.max(42000,text.length*850/rate),()=>fail('timeout'))
    }
    function end(){
      if(serial!==token)return
      clearTimeout(timer);utterance=null
      // A few browser voices only signal completion.
      started=true
      move(1)
    }
    if(useLocal){
      localMode=true;loading=true;publish(true)
      watch(45000,()=>fail('local-error'))
      const next=cues[position+1]?.text
      local.play({text,rate,next,start:begin,end}).catch(()=>{if(serial===token)fail('local-error')})
      return
    }
    localMode=false;loading=false;publish(true)
    function failed(type){
      if(serial!==token)return
      // A broken or inaccessible system service must not discard the current sentence.
      if(local&&!selected&&!['not-allowed','audio-busy','interrupted','canceled'].includes(type)){
        abort();localMode=true;say()
      }else fail(type)
    }
    try{
      const v=selected||list.find(v=>v.default)||list.find(v=>v.localService)||list[0]
      const u=utterance=new window.SpeechSynthesisUtterance(text)
      u.lang=v?.lang||'ja-JP'
      if(v)u.voice=v
      u.rate=rate
      u.onstart=()=>begin()
      u.onend=end
      u.onerror=e=>failed(e.error)
      watch(20000,()=>failed('timeout'))
      if(synth.paused)synth.resume()
      synth.speak(u)
    }catch{failed('synthesis-failed')}
  }
  function start(config){
    if(!byId.has(config.id))return
    abort()
    started=false;localMode=false
    request={id:config.id,scope:config.scope||'one',mode:config.mode==='simple'?'simple':'full',refs:config.refs??preferences.refs}
    queue=playlist(request.id,request.scope)
    at=Number.isInteger(config.at)&&queue[config.at]?config.at:0
    position=config.position??0;refresh();say()
  }
  function toggle(){
    if(status==='idle')return
    if(status==='playing'){abort();status='paused';persist();publish()}
    else{abort();say()}
  }
  function configure(patch){
    if('voice' in patch)localMode=false
    Object.assign(preferences,patch)
    save('speech',preferences)
    if(status==='playing'&&('rate' in patch||'voice' in patch)){abort();say()}
    else if(status!=='idle')publish(patch.follow===true)
  }
  function seek(n){
    if(status==='idle')return
    abort();position=Math.max(0,Math.min(cues.length-1,n))
    if(status==='playing')say()
    else {persist();publish(true)}
  }
  function chapter(delta){
    if(status==='idle'||!queue[at+delta])return
    abort();at+=delta;position=0;refresh()
    if(status==='playing')say()
    else{persist();publish(true)}
  }
  return {available,builtIn:local?localID:null,voices,preferences,current,start,stop,toggle,configure,seek,chapter,move:n=>move(n,true)}
}
window.spoken={pronounce,markup,script,playlist,create,rates}
})()

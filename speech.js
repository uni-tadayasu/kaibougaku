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
    .replace(/(\d)[〜～–](?=[CTLSV\d])/g,'$1から')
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
function create({receive,read,save}){
  const synth=window.speechSynthesis
  const available=Boolean(synth&&window.SpeechSynthesisUtterance)
  const voices=()=>available?synth.getVoices().filter(v=>/^ja(?:[-_]|$)/i.test(v.lang)):[]
  const preferences={rate:1,voice:'',follow:true,refs:false,...read('speech',{})}
  if(!rates.includes(preferences.rate))preferences.rate=1
  let status='idle',request=null,queue=[],at=0,cues=[],position=0,token=0,utterance=null,timer=null,issue=''
  const current=()=>({status,request,m:queue[at],at,position,cue:cues[position],total:queue.length,length:cues.length,issue})
  const publish=(move=false)=>receive(current(),move)
  const persist=()=>{if(request)save('resume',{...request,at,position})}
  function abort(){
    token++
    clearTimeout(timer)
    if(utterance){utterance.onstart=utterance.onend=utterance.onerror=null;utterance=null}
    if(available)synth.cancel()
  }
  function stop(completed=false){
    if(status==='idle')return
    if(completed)save('resume',null)
    else persist()
    abort()
    status='idle';issue='';request=null;queue=[];cues=[];position=at=0
    publish()
  }
  function fail(type){
    abort();status='error'
    const errors={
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
    status='playing';issue=''
    persist();publish(true)
    try{
      const list=voices()
      const v=list.find(v=>v.voiceURI===preferences.voice)||list.find(v=>v.default)||list.find(v=>v.localService)||list[0]
      const u=utterance=new window.SpeechSynthesisUtterance(cues[position].text)
      u.lang=v?.lang||'ja-JP'
      if(v)u.voice=v
      u.rate=preferences.rate
      const watch=ms=>{
        clearTimeout(timer)
        timer=setTimeout(()=>{if(serial===token)fail('timeout')},ms)
      }
      u.onstart=()=>{if(serial===token)watch(Math.max(42000,u.text.length*850/preferences.rate))}
      u.onend=()=>{
        if(serial!==token)return
        clearTimeout(timer);utterance=null
        move(1)
      }
      u.onerror=e=>{if(serial===token)fail(e.error)}
      watch(20000)
      if(synth.paused)synth.resume()
      synth.speak(u)
    }catch{fail('synthesis-failed')}
  }
  function start(config){
    if(!byId.has(config.id))return
    abort()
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
  return {available,voices,preferences,current,start,stop,toggle,configure,seek,chapter,move:n=>move(n,true)}
}
window.spoken={pronounce,markup,script,playlist,create,rates}
})()

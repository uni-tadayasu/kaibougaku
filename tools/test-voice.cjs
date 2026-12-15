'use strict'
// Standalone tests only. No requests to any speech services, and no browser or package dependencies.
const assert=require('node:assert/strict')
global.window={atlas:[],guides:[],sources:[]}
for (const f of ['data/cranial','data/shoulder','data/torso','data/arms','data/hip','data/legs','data/guide','summaries','model','readings','speech']) require('../'+f)
const {book,spoken,atlas,guides,summaries}=window
const {byId,all,address,resolve,regions,fields,citations,esc}=book
const {script,pronounce,markup,playlist}=spoken
const fieldNames=['origin','insertion','action','nerve','landmark','fascia','trigger','care']
const fieldTabs=['basic','basic','basic','basic','layer','layer','point','point']
assert.equal(all.length,187)
assert.equal(byId.size,187)
assert.equal(atlas.length,165)
assert.equal(guides.length,22)
assert.equal(Object.keys(summaries).length,187)
assert.deepEqual(fields.map(f=>f[0]),fieldNames)
assert.deepEqual(fields.map(f=>f[2]),fieldTabs)
assert.equal(pronounce('119番'),'いちいちきゅうばん')
assert.equal(pronounce('C7〜T12'),'シー7からティー12')
assert.equal(pronounce('1/3'),'3ぶんの1')
assert.equal(pronounce('僧帽筋'),'そうぼうきん')
let routeCount=0
const expected={full:[],simple:[],refs:[]}
const warnings=[]
for(const [index,m] of all.entries()){
  assert.equal(byId.get(m.id),m)
  assert.equal(summaries[m.id].length,3)
  assert(summaries[m.id].every(text=>text.length>7&&text.endsWith('。')))
  for(const tab of m.group?['guide']:['basic','layer','point']){
    const [id,mode]=resolve(address(m.id,tab))
    assert.equal(id,m.id)
    assert.equal(mode||'basic',tab==='guide'?'basic':tab)
    const legacy=resolve(book.origin+'#'+m.id+'/'+tab)
    assert.equal(legacy[0],m.id);assert.equal(legacy[1],tab)
    routeCount++
  }
  const meta=book.metadata(m.id)
  assert.equal(meta.url,address(m.id))
  assert.equal(JSON.parse(meta.ld)['@graph'][0].headline,m.name)
  assert.deepEqual(playlist(m.id,'one'),[m])
  assert.deepEqual(playlist(m.id,'onward'),all.slice(index))
  assert.deepEqual(playlist(m.id,'section'),all.filter(a=>m.group?m.group===a.group:m.region===a.region))
  assert.deepEqual(playlist(m.id,'book'),all)
  const start=m.group?'guide':'basic', header=['title',start,'',m.group?m.name:m.name+'。'+regions[m.region]+'、'+m.depth+'。']
  const textSections=m.group?
    [['lead','guide','',m.lead],...m.blocks.map(([title,text],i)=>['block'+i,'guide',title,text]),['related','guide','図鑑で読み比べる',m.related.join('、')+'。']]:
    [['english','basic','英語名',m.en+'。'],...fields.map(([key,title,tab])=>[key,tab,title,m[key]])]
  const points=summaries[m.id].map((text,i)=>['sum'+i,start,m.group?'':['働き','周りの組織','痛みと注意'][i],text])
  const sources=m.refs.map((url,i)=>{
    const src=citations.get(url)
    return ['ref'+i,m.group?'guide':'point','参考文献'+(i+1),src.title+'。'+src.publisher+'。']
  })
  const modes={full:[header,...textSections],simple:[header,...points],refs:[header,...textSections,...sources]}
  for (const [mode,sections] of Object.entries(modes)){
    const cues=script(m,mode==='simple'?'simple':'full',mode==='refs')
    if(mode==='simple') assert.deepEqual(cues,script(m,mode,true))
    const yielded=[]
    for(const [key,tab,title,text] of sections){
      const nodes=[...markup(key,text).matchAll(/<span data-read="([^"]+)">([^<]*)<\/span>/gu)]
      assert(nodes.length>0,text)
      assert.equal(nodes.map(n=>n[2]).join(''),esc(text),m.id+' '+key)
      const matching=cues.filter(c=>c.key.startsWith(key+'-'))
      assert.equal(nodes.length,matching.length,m.id+' '+key)
      const original=pronounce((title?title+'。':'')+text)
      const said=matching.map(c=>c.text).join('')
      if(said!==original&&mode!=='refs')warnings.push([m.id,mode,key,original,said])
      assert.equal((said.match(/いちいちきゅうばん/g)||[]).length,((title+text).match(/119番/g)||[]).length,m.id+' '+key+' '+text+' '+said)
      if(!title&&key==='title'&&m.region)assert(said.startsWith(m.kana),m.id)
      for(const [i,node] of nodes.entries()){
        const c=matching[i]
        assert.equal(c.key,node[1])
        assert.equal(c.tab,tab)
        assert.equal(c.label,title)
        assert(c.text.trim().length>0)
        assert(!c.text.includes('undefined'))
        const raw=node[2].replaceAll('&quot;','"').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&')
        assert.equal(c.text,pronounce((i===0&&title?title+'。':'')+raw))
        yielded.push(c)
      }
    }
    assert.deepEqual(yielded,cues)
    expected[mode].push(...cues.map((c,pos)=>[m.id,c.key,c.tab,c.text,pos,index]))
  }
}
for(const r of Object.keys(regions)) {
  const slug='region/'+r
  assert.equal(resolve(address(slug))[0],slug)
  assert.equal(resolve(book.origin+'#'+slug)[0],slug)
  routeCount++
}
console.log('Unique article, field and highlight coverage',all.length,routeCount,Object.fromEntries(Object.entries(expected).map(([k,v])=>[k,v.length])))
console.log('Potential pronunciation differences across chunk cuts:',warnings.length,JSON.stringify(warnings.slice(0,8)))

// Simulate the speech API scheduling events after user actions. Each engine gets a fresh synthesizer.
const realTimers=[global.setTimeout,global.clearTimeout]
const timers=new Map()
let timerId=0
global.setTimeout=(f,ms)=>{timers.set(++timerId,{f,ms});return timerId}
global.clearTimeout=id=>timers.delete(id)
class FakeUtterance {constructor(text){this.text=text}}
const defaultVoices=[
  {lang:'en-US',default:true,voiceURI:'en'},
  {lang:'ja-JP',voiceURI:'ja1',localService:true},
  {lang:'ja_JP',voiceURI:'ja2'},
  {lang:'ja',voiceURI:'ja3',default:true}
]
function setup({store={},voices=defaultVoices,available=true,throws=false,autoStart=true}={}){
  const events=[],trace=[]
  const synth={
    active:null,cancels:0,resumes:0,paused:false,throws,
    getVoices(){return voices},
    cancel(){this.active=null;this.cancels++},
    resume(){this.paused=false;this.resumes++},
    speak(u){
      if(this.throws)throw new Error('synthesis unavailable')
      assert.equal(this.active,null,'no overlapping speech')
      this.active=u
      trace.push(u)
      if(autoStart)u.onstart?.()
    },
    done(){const u=this.active;assert(u,'missing utterance');this.active=null;u.onend()},
    fail(error){const u=this.active;assert(u);this.active=null;u.onerror({error})}
  }
  window.speechSynthesis=available?synth:undefined;window.SpeechSynthesisUtterance=available?FakeUtterance:undefined
  const r=spoken.create({
    receive(state,move){events.push({state,move})},
    read(k,d){return structuredClone(store[k]??d)},
    save(k,v){store[k]=structuredClone(v)}
  })
  return {r,synth,store,events,trace}
}
try{
  const id='trapezius'
  const {r,synth,store,events,trace}=setup()
  assert.equal(r.current().status,'idle')
  assert.deepEqual(r.voices().map(v=>v.voiceURI),['ja1','ja2','ja3'])
  synth.paused=true;r.start({id,scope:'section'})
  assert.equal(synth.resumes,1);assert.equal(r.current().total,13)
  assert.equal(synth.active.voice.voiceURI,'ja3')
  const old={start:synth.active.onstart,end:synth.active.onend,err:synth.active.onerror}
  r.configure({voice:'ja1',rate:1.25})
  assert.equal(synth.active.rate,1.25);assert.equal(synth.active.voice.voiceURI,'ja1')
  old.start();old.end();old.err({error:'canceled'})
  assert.equal(r.current().position,0);assert.equal(r.current().status,'playing')
  assert.equal(timers.size,1)
  synth.done()
  const previous=synth.active.text
  const late=synth.active.onend
  r.toggle();assert.equal(synth.active,null);assert.equal(r.current().status,'paused')
  late();assert.equal(r.current().position,1)
  r.toggle();assert.equal(synth.active.text,previous);assert.equal(r.current().status,'playing')
  r.seek(4);assert.equal(r.current().position,4);r.move(-1);assert.equal(r.current().position,3)
  r.move(1);assert.equal(r.current().position,4)
  r.seek(99999);assert.equal(r.current().position,r.current().length-1)
  r.move(1);assert.equal(r.current().at,1);assert.equal(r.current().position,0)
  r.move(-1);assert.equal(r.current().at,0);assert.equal(r.current().position,r.current().length-1)
  r.chapter(1);assert.equal(r.current().at,1);assert.equal(r.current().position,0)
  r.chapter(-1);assert.equal(r.current().m.id,id)
  r.chapter(-1);assert.equal(r.current().at,0)
  r.seek(-10);assert.equal(r.current().position,0)
  r.toggle();r.chapter(1);r.seek(2);assert.equal(r.current().at,1);assert.equal(r.current().position,2)
  assert.equal(synth.active,null);r.toggle()
  r.configure({follow:false});assert.equal(r.preferences.follow,false)
  const last=synth.active.text
  const lateError=synth.active.onerror,lateEnd=synth.active.onend
  r.stop();assert.equal(r.current().status,'idle')
  lateError({error:'canceled'});lateEnd();assert.equal(r.current().status,'idle')
  assert.equal(store.resume.at,1);assert.equal(store.resume.position,2)
  const copy=setup({store:JSON.parse(JSON.stringify(store))})
  copy.r.start(copy.store.resume);assert.equal(copy.synth.active.text,last)
  assert.equal(copy.synth.active.rate,1.25);assert.equal(copy.synth.active.voice.voiceURI,'ja1')
  assert.equal(copy.r.preferences.follow,false)
  copy.r.start({id});assert.equal(copy.r.current().position,0);assert.equal(copy.r.current().m.id,id)
  copy.r.stop()
  for(const error of ['network','not-allowed','audio-busy','voice-unavailable','synthesis-failed']){
    r.start({id});synth.fail(error)
    assert.equal(r.current().status,'error')
    assert(r.current().issue)
    r.toggle();assert.equal(r.current().status,'playing');r.stop()
  }
  r.start({id});assert.equal(timers.size,1);[...timers.values()][0].f()
  assert.equal(r.current().status,'error');assert.match(r.current().issue,/応答/)
  r.stop()
  const missing=setup({available:false});missing.r.start({id});assert.equal(missing.r.current().status,'error');missing.r.stop()
  const thrown=setup({throws:true});thrown.r.start({id});assert.equal(thrown.r.current().status,'error');thrown.r.stop()
  const nov=setup({voices:[]});nov.r.start({id});assert.equal(nov.synth.active.lang,'ja-JP');nov.r.stop()
  assert.equal(timers.size,0)
  console.log('Rate, Japanese voice selection, stale callbacks, seek/skip, pause/restart, resume across reload, timeout and unavailable/error paths passed')
  // Accepting speak() is not evidence that the device has started playing audio.
  const oldResume={id:'orientation',scope:'book',mode:'full',refs:true,at:90,position:5}
  for(const failure of ['network','timeout','throws','unsupported']){
    const {r,synth,store}=setup({
      store:{resume:structuredClone(oldResume)},autoStart:false,
      throws:failure==='throws',available:failure!=='unsupported'
    })
    const preserved=()=>assert.deepEqual(store.resume,oldResume,failure+' before onstart erased progress')
    r.start({id,scope:'section',mode:'simple'})
    preserved()
    const staleStart=synth.active?.onstart
    if(failure==='network')synth.fail('network')
    if(failure==='timeout'){
      assert.equal(timers.size,1)
      ;[...timers.values()][0].f()
    }
    assert.equal(r.current().status,'error')
    staleStart?.()
    preserved()
    r.chapter(1);preserved()
    r.seek(2);preserved()
    r.move(1);preserved()
    r.stop();preserved()
    assert.equal(timers.size,0)
  }
  {
    const {r,synth,store}=setup({store:{resume:structuredClone(oldResume)},autoStart:false})
    r.start({id,scope:'section',mode:'simple'})
    synth.fail('audio-busy')
    r.chapter(1);r.seek(2);r.toggle()
    assert.deepEqual(store.resume,oldResume)
    synth.active.onstart()
    const current={id,scope:'section',mode:'simple',refs:false,at:1,position:2}
    for(const [key,value] of Object.entries(current))assert.equal(store.resume[key],value)
    const saved=structuredClone(store.resume)
    r.start({id:'orientation',scope:'one'})
    synth.fail('network');r.stop()
    assert.deepEqual(store.resume,saved,'a new session needs its own successful start')
    assert.equal(timers.size,0)
  }
  console.log('Resume protected before first playback and replaced only after successful retry')
  for(const mode of ['full','simple','refs']){
    const {r,synth,store}=setup()
    r.start({id,scope:'book',mode:mode==='simple'?'simple':'full',refs:mode==='refs'})
    let i=0
    while(r.current().status==='playing'){
      const s=r.current()
      assert.deepEqual([s.m.id,s.cue.key,s.cue.tab,synth.active.text,s.position,s.at],expected[mode][i])
      assert.equal(store.resume.at,s.at)
      assert.equal(store.resume.position,s.position)
      synth.done()
      i++
      assert(i<=expected[mode].length)
    }
    assert.equal(i,expected[mode].length);assert.equal(store.resume,null)
    assert.equal(r.current().status,'idle');assert.equal(synth.active,null);assert.equal(timers.size,0)
    console.log('Continuous full book traversal passed:',mode,i)
  }
}finally{
  ;[global.setTimeout,global.clearTimeout]=realTimers
}

'use strict'
;(() => {
const $ = (s, el=document) => el.querySelector(s)
const $$ = (s, el=document) => [...el.querySelectorAll(s)]
const {atlas, sources, guides, bodyIcons} = window
const {book,spoken,summaries}=window
const {regions,groups,byId,citations,esc,root,address}=book
const byName = new Map(atlas.map(m=>[m.name,m]))
const {markup}=spoken
const regionNames=Object.keys(regions)
const muscles = Object.fromEntries(regionNames.map(r=>[r,atlas.filter(m=>m.region===r)]))
const subgroups={fascia:'FASCIA',trigger:'TRIGGER POINTS',basics:'FUNDAMENTALS'}
const groupIcons={atlas:'book',fascia:'layers',trigger:'target',basics:'shield'}
const fields = {
  basic:[['origin','起始','start'],['insertion','停止','pin'],['action','作用','activity'],['nerve','支配神経','nerve']],
  layer:[['landmark','位置と触察の目印','scan'],['fascia','筋膜・周囲の組織','layers'],['care','施術時の注意','shield']],
  point:[['trigger','圧痛と関連痛','target'],['care','施術時の注意','shield'],['landmark','位置と触察の目印','scan']]
}
const tabs={basic:'基本解剖',layer:'筋膜・触察',point:'トリガー'}
const icons={
  sound:'M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
  play:'M6 4 20 12 6 20Z',pause:'M7 5h3v14H7zM15 5h3v14h-3z',
  prev:'M5 5v14M19 5 9 12l10 7z',next:'M19 5v14M5 5l10 7L5 19z',
  settings:'M3 6h5m4 0h9M3 12h10m4 0h4M3 18h3m4 0h11M12 6a2 2 0 1 0-4 0 2 2 0 1 0 4 0M17 12a2 2 0 1 0-4 0 2 2 0 1 0 4 0M10 18a2 2 0 1 0-4 0 2 2 0 1 0 4 0',
  book:'M12 6c-3-2-6-2.5-10-2v15c4-.5 7 0 10 2 3-2 6-2.5 10-2V4c-4-.5-7 0-10 2v15',
  layers:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
  target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  shield:'M12 2c3 2 6 3 9 3v5c0 6-3 9-9 12-6-3-9-6-9-12V5c3 0 6-1 9-3m-4 10 3 3 5-6',
  search:'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 0 1 14 0M16 16l5 5',
  bookmark:'M5 21.5V4a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 19 4v17.5l-7-5z',
  left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7', down:'m5 9 7 7 7-7',
  arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',
  plus:'M5 12h14M12 5v14',minus:'M5 12h14',close:'m6 6 12 12M6 18 18 6',
  expand:'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6',
  reduce:'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.5',
  list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
  start:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0m6 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  activity:'M2 12h5l3-9 4 18 3-9h5',
  nerve:'m3 4 5 3v5l4 2 3-2V7l5-3M3 11l5 1m7 0 6-1M12 14v7m0-4 6 3M8 7l1-4m6 4-1-4M7 20l5-3',
  scan:'M3 9V4h5M16 4h5v5M3 15v5h5m8 0h5v-5M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  external:'M14 3h7v7m0-7L10 14M9 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
  font:'M2 18 8 5l6 13M4 14h8m2-6h8m-4 0v10',
  link:'m9 15 6-6M7 10l-3 3a5 5 0 0 0 7 7l3-3m3-3 3-3a5 5 0 0 0-7-7l-3 3',
  map:'M12 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3 8l6 2v4l-2 8m14-14-6 2v4l2 8m-8-8h6'
}
const icon=(id,size=20)=>`<svg class="ico ${id}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[id]}"/></svg>`
const btn=(id,label,ico,cls='',size=19)=>`<button type="button" class="icon-btn ${cls}" data-action="${id}" title="${label}" aria-label="${label}">${icon(ico,size)}</button>`
const read=(key,def)=>{try{return JSON.parse(localStorage.getItem('kaibo.'+key))??def}catch{return def}}
const save=(key,value)=>{try{localStorage.setItem('kaibo.'+key,JSON.stringify(value));return true}catch{return false}}
const saved=new Set([].concat(read('bookmarks',[])).filter(id=>byId.has(id)))
let typeSize=[0,1,2].includes(read('type',0))?read('type',0):0
document.documentElement.dataset.type=typeSize
const main=$('#main'), modal=$('#modal')
let state,side='back',prevRoute='trapezius',zoom=1,offset={x:0,y:0},dragging,noteTimer
const mobile=matchMedia('(max-width: 760px)')
const count=(a,b)=>String(a+1).padStart(2,'0')+' / '+String(b).padStart(2,'0')
const chapters=g=>guides.filter(x=>x.group===g)
const bookmark=(id)=>`<button data-action="save" data-item="${id}" class="icon-btn mark" aria-pressed="${saved.has(id)}" aria-label="${saved.has(id)?'しおりを外す':'しおりを追加'}" title="${saved.has(id)?'しおりを外す':'しおりを追加'}">${icon('bookmark',21)}</button>`
const notice=t=>{clearTimeout(noteTimer);const n=$('#notice');n.innerText=t;n.classList.add('show');noteTimer=setTimeout(()=>n.classList.remove('show'),2200)}
function route() {
  const [key,p]=book.resolve(location.href)
  if(key.startsWith('region/'))return {group:'atlas',region:key.slice(7),list:true}
  const item=byId.get(key)||byId.get('trapezius')
  if(item.group)return {group:item.group,item}
  return {group:'atlas',region:item.region,item,tab:Object.hasOwn(tabs,p)?p:'basic',home:key==='map'}
}
function visit(dest,automatic=false){
  if(!automatic&&reader.current().status!=='idle')reader.stop()
  if(dest!==location.href)history[automatic?'replaceState':'pushState']({},'',dest)
  render(automatic)
}
function header(){
  $('#header').innerHTML=`<a href="${address('map')}" class="brand"><img width="39" height="39" src="${root}assets/icon-192.png" alt="">解剖学全書</a>
  <nav aria-label="全書の章">${Object.entries(groups).map(([key,label])=>`<a href="${address(key==='atlas'?(mobile.matches?'map':prevRoute):chapters(key)[0].id)}" ${key===state.group?'aria-current="page"':''}>${icon(groupIcons[key],19)}${label}</a>`).join('')}</nav>
  <div class="tools"><button data-action="search" class="top-search" aria-label="全書を検索">${icon('search',19)}<span>筋肉・用語を検索</span><kbd>/</kbd></button>
  <button class="top-speak" data-action="listen" aria-label="読み上げ設定" title="読み上げ設定">${icon('sound',21)}<span>読み上げ</span></button>
  <button class="top-save"  data-action="saved" aria-label="しおり一覧">${icon('bookmark',21)}<span>しおり</span><b id="bmDot" ${saved.size?'':'hidden'}></b></button>
  <button data-action="text" class="text-size" title="文字サイズ" aria-label="文字サイズ">${icon('font',22)}</button></div>`
}
const regionButtons=()=>regionNames.map(r=>`<a href="${address('region/'+r)}"  class="region ${state.region===r?'selected':''}" ${state.region===r?'aria-current="true"':''}><i aria-hidden="true">${bodyIcons[r]}</i><span>${regions[r]}</span><small>${muscles[r].length}</small></a>`).join('')
const aboutBtn=()=>`<button class="about-btn" data-action="about">${icon('info',17)}この全書について</button>`
function sidebar(){
  return `<aside class="side"><div class="side-title">部位から探す</div><nav aria-label="部位別索引">${regionButtons()}</nav>
    <div class="side-foot"><div class="totals">全 ${regionNames.length} 部位<span></span>${atlas.length} 項目</div>${aboutBtn()}</div></aside>`
}
// Regional navigation anchors. These buttons do not indicate pressure points.
const points={
  back:[
    ['head','頭部',1,27,53,6],['neck','頸部',-1,22,126,11],
    ['shoulder','肩・肩甲帯',1,89,194,19],['back','背部・腰部',-1,49,306,27],
    ['arm','上腕・前腕',1,145,366,33],['hip','股関節・殿部',-1,60,460,42],
    ['hand','手・手指',1,203,515,55],['thigh','大腿・膝',-1,62,595,62],
    ['leg','下腿・足関節',1,65,777,78],['foot','足部・足趾',-1,76,970,92]
  ],
  front:[
    ['head','頭部・顔面',1,26,75,6],['neck','頸部',-1,24,142,12],
    ['shoulder','肩・肩甲帯',1,110,200,18],['chest','胸部・呼吸',-1,52,221,23],
    ['arm','上腕・前腕',1,128,308,29],['core','腹部・骨盤底',-1,32,358,35],
    ['hip','股関節・殿部',1,69,437,42],['hand','手・手指',-1,202,522,54],
    ['thigh','大腿・膝',1,54,578,59],['leg','下腿・足関節',-1,64,790,79],['foot','足部・足趾',1,63,975,92]
  ]}
function mapBody(){
  return `<div class="stage"><div class="anatomy ${side}" role="img" aria-label="全身の${side==='front'?'前':'背'}面イメージ"></div>
    <svg class="leaders" aria-hidden="true" width="100%" height="100%"></svg>
    ${points[side].map(([r,label,sign,x,y,ty])=>`<a href="${address('region/'+r)}"  class="label ${state.region===r?'on':''} ${sign===1?'east':'west'}" style="top:${ty}%" aria-label="${regions[r]}の筋肉一覧"><span>${label}</span></a>`).join('')}</div>`
}
function bodyMap(){
  return `<section class="map" aria-label="人体図から探す">
    <div class="map-head"><button class="mobile-index" data-action="regions">${icon('list',17)}部位一覧</button>
    <div class="segments" aria-label="表示方向">${['front','back'].map((s,i)=>`<button data-action="${s}" aria-pressed="${s===side}">${i===0?'前面':'背面'}</button>`).join('')}</div>${btn('expand','人体図を拡大','expand','full')}</div>
    <div class="viewer">${mapBody()}</div>
    <div class="map-foot"><span>${icon('info',14)}部位を選んで筋肉を表示</span><div class="zoom">${btn('minus','縮小','minus','',17)}<button data-action="reset" title="表示をリセット" aria-label="表示をリセット">100%</button>${btn('plus','拡大','plus','',17)}</div></div>
  </section>`
}
function drawMap(){
  const stage=$('.stage')
  if(!stage||!stage.offsetHeight)return
  const w=stage.clientWidth,h=stage.clientHeight
  const svg=$('.leaders',stage),labels=$$('.label',stage)
  svg.innerHTML=points[side].map(([r,,sign,x,y,ty],i)=>{
    const px=w/2+sign*x*h/1024, py=y*h/1024
    const target=labels[i], qx=target.offsetLeft+(sign===1?0:target.offsetWidth),qy=h*ty/100
    const b=px+.48*(qx-px)
    const on=state.region===r
    return `<g class="${on?'on':''}"><path d="M${qx} ${qy}H${b}L${px} ${py}"/>${on?`<circle class="halo" cx="${px}" cy="${py}" r="11"/>`:''}<circle cx="${px}" cy="${py}" r="${on?5.5:3.9}"/><a href="${address('region/'+r)}"  tabindex="-1" aria-hidden="true"><circle class="hit" cx="${px}" cy="${py}" r="16"/></a></g>`
  }).join('')
  positionMap()
}
function positionMap(){
  const el=$('.stage')
  if(!el)return
  for (const [axis,dim] of [['x','offsetWidth'],['y','offsetHeight']]){
    const max=el[dim]*(zoom-1)/2
    offset[axis]=Math.max(-max,Math.min(max,offset[axis]))
  }
  el.style.transform=`translate(${offset.x}px,${offset.y}px) scale(${zoom})`
  el.parentNode.classList.toggle('pan',zoom>1)
  $('[data-action="reset"]').textContent=Math.round(zoom*100)+'%'
  $('[data-action="minus"]').disabled=zoom<=1
  $('[data-action="plus"]').disabled=zoom>=2.5
}
const resizer=new ResizeObserver(drawMap)
function changeSide(s){
  side=s;zoom=1
  for(const b of $$('.segments button'))b.setAttribute('aria-pressed',b.dataset.action===side)
  resizer.disconnect()
  $('.viewer').innerHTML=mapBody()
  resizer.observe($('.stage'))
  drawMap()
}
function expandMap(force){
  const map=$('.map')
  if(!map)return
  const open=force??!map.classList.contains('wide')
  map.classList.toggle('wide',open)
  document.body.classList.toggle('expanded',open)
  for(const el of $$('#header,.side,.detail'))el.inert=open
  const b=$('.full')
  b.innerHTML=icon(open?'reduce':'expand',19)
  b.title=open?'元の表示に戻す':'人体図を拡大'
  b.setAttribute('aria-label',b.title)
  zoom=1
  drawMap()
}

const linkMuscle=(m,t='basic')=>address(m.id,t)
const articleLink=m=>address(m.id)
function references(items){
  return `<details class="refs"><summary>${icon('book',17)}参考文献<span>${items.length}</span>${icon('down',15)}</summary><ol>${items.map((url,i)=>{const src=citations.get(url);return `<li data-ref="${i}"><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(src.title)} ${icon('external',13)}</a><small>${esc(src.publisher)}</small></li>`}).join('')}</ol></details>`
}
function simpleRow(m){
  return `<a class="option" href="${articleLink(m)}"><div><strong>${m.name}</strong><small>${m.en?esc(m.en):groups[m.group]}</small></div>${m.depth?`<span class="tag">${m.depth}</span>`:''}${icon('right',15)}</a>`
}
const backMap=()=>`<a class="backmap" href="${address('map')}">${icon('back',17)}人体図へ戻る</a>`
function indexPanel(){
  const r=state.region
  return `<div class="region-head">${backMap()}<div class="between"><h1>${regions[r]}</h1><button class="link-btn" data-action="regions">部位を変更${icon('down',14)}</button></div>
    <div class="filters" aria-label="深さで絞り込み">${['すべて','浅層','中間層','深層'].map((d,i)=>`<button data-action="depth" data-depth="${d}" aria-pressed="${!i}">${d}</button>`).join('')}</div></div>
    <div class="results" id="muscle-results">${regionList('すべて')}</div>`
}
function regionList(depth){
  const items=muscles[state.region].filter(m=>depth==='すべて'||m.depth===depth)
  return `<div class="minor" role="status">${items.length} 項目</div>${items.map(simpleRow).join('')||'<p class="empty">この層に該当する項目はありません。ほかの層をお選びください。</p>'}`
}
function headerArrows(){
  const {item:m,region:r,tab:t}=state
  const arr=muscles[r],pos=arr.indexOf(m)
  const adjacent=d=>atlas[(atlas.indexOf(m)+d+atlas.length)%atlas.length]
  return `<div class="article-nav"><a class="crumb" href="${address('region/'+r)}" >${icon('list',17)}${regions[r]}の筋肉一覧</a>
    <div class="arrows"><a title="前の筋肉　${adjacent(-1).name}" aria-label="前の筋肉 ${adjacent(-1).name}" class="icon-btn" href="${linkMuscle(adjacent(-1),t)}">${icon('left',16)}</a><span>${count(pos,arr.length)}</span><a title="次の筋肉　${adjacent(1).name}" aria-label="次の筋肉 ${adjacent(1).name}" class="icon-btn" href="${linkMuscle(adjacent(1),t)}">${icon('right',16)}</a></div></div>`
}
const guideJump=(id,label)=>`<a href="${address(id)}" class="jump">${icon(groupIcons[byId.get(id).group],19)}<span>${label||byId.get(id).name}</span>${icon('right',16)}</a>`
const copyright=()=>`<footer><span>学習用資料です。診断や治療の判断には医療機関での評価が必要です。</span><div>${aboutBtn()}<small>© KASAI SOLUTIONS</small></div></footer>`
const share=()=>`<button class="link-btn share" data-action="copy">${icon('link',16)}このページのリンクをコピー</button>`
function muscleArticle(){
  const {item:m,tab:t}=state
  const next=atlas[(atlas.indexOf(m)+1)%atlas.length]
  const guideId=t==='basic'?'attachments':t==='point'?'definition':({hip:'lateral-thigh',thigh:'lateral-thigh',leg:'plantar',foot:'plantar',arm:'wrist',hand:'wrist',core:'lumbar',back:'lumbar'}[m.region]||'layers')
  return `${backMap()}${headerArrows()}
    <article class="muscle">
    <div class="title-row" data-read="title-0"><div><h1 class="${m.name.length>=7?'long':''}">${m.name}</h1><div class="subname"><span>${m.kana}</span><i></i><span lang="en" data-read="english-0">${esc(m.en)}</span></div></div>${bookmark(m.id)}</div>
    <div class="tags" data-reading-heading><span class="tag">${icon('layers',14)}${m.depth}</span><span class="tag location">${regions[m.region]}</span>${audioButton()}</div>
    ${quick(m)}
    <nav class="tabs" aria-label="解説の切り替え">${Object.entries(tabs).map(([key,name])=>`<a href="${linkMuscle(m,key)}" ${t===key?'aria-current="page"':''}>${name}</a>`).join('')}</nav>
    ${Object.entries(fields).map(([tab,rows])=>`<div class="fields" ${tab===t?'':'hidden'} data-tab="${tab}">
    ${rows.map(([key,name,ic])=>`<section class="field ${key}"><h2>${icon(ic,20)}${name}</h2><p>${markup(key,m[key])}</p></section>`).join('')}
    </div>`).join('')}
    ${t==='point'?'<p class="callout">痛みの広がりには個人差があります。図の印は部位の目印で、圧迫する場所を示すものではありません。</p>':''}
    ${t==='basic'?`<a class="jump highlight" href="${address(m.id,'point')}">${icon('target',20)}<span>${m.name}のトリガーポイント</span>${icon('right',16)}</a>`:''}
    ${t!=='basic'?comparison(t==='layer'?'fascia':'trigger',m.region):''}
    ${guideJump(guideId)}
    ${references(m.refs)}${share()}
    <a class="next-muscle" href="${linkMuscle(next,t)}"><span>次の筋肉</span>${next.name} ${icon('arrow',19)}</a>
    </article>${copyright()}`
}
function comparison(g,r){
  const isPoint=g==='trigger', title=isPoint?'圧痛・関連痛':'筋膜のつながり'
  return `<button class="jump compare" data-action="compare" data-group="${g}" data-region="${r||'shoulder'}">${icon('list',19)}<span>${r?regions[r]+'の'+title+'を比較':'部位別に'+title+'を読む'}</span>${icon('right',16)}</button>`
}
function showComparison(g,r){
  const point=g==='trigger'
  const menu=`<select id="compare-region" aria-label="比較する部位" data-group="${g}">${regionNames.map(key=>`<option value="${key}" ${r===key?'selected':''}>${regions[key]}（${muscles[key].length}項目）</option>`).join('')}</select>`
  const contents=`<div id="compare-body">${compareRows(g,r)}</div>`
  openDialog(point?'圧痛・関連痛を比較':'筋膜のつながりを比較',menu+contents,'comparison')
}
function compareRows(g,r){
  const point=g==='trigger'
  return `<p class="small-print">${point?'痛みの広がりには個人差があります。筋名を選ぶと、安全上の注意と出典も確認できます。':'筋名を選ぶと、各筋の位置関係や触察の目印も確認できます。'}</p>`+muscles[r].map(m=>`<section><a href="${linkMuscle(m,point?'point':'layer')}">${m.name}${icon('right',16)}</a><p>${esc(point?m.trigger:m.fascia)}</p></section>`).join('')
}
document.addEventListener('change',e=>{
  if(e.target.id==='compare-region'){
    const box=$('#compare-body')
    box.innerHTML=compareRows(e.target.dataset.group,e.target.value)
    box.scrollTop=0
  }
})
function toc(){
  const {group:g,item}=state
  return `<nav class="toc" aria-label="解説の目次">${chapters(g).map((v,i)=>`<a href="${address(v.id)}" ${v===item?'aria-current="page"':''}><small>${('0'+(i+1)).slice(-2)}</small><span>${v.name}</span></a>`).join('')}</nav>`
}
function guidePanel(){
  const {group:g,item:m}=state,arr=chapters(g),index=arr.indexOf(m)
  const next=arr[index+1]||chapters(({fascia:'trigger',trigger:'basics',basics:'fascia'})[g])[0]
  return `<aside class="bookside"><h2>${icon(groupIcons[g],23)}${groups[g]}</h2>${toc()}${aboutBtn()}</aside>
    <div class="reader" id="reading" tabindex="-1">
      <article class="guide">
        <div class="guide-head">
        <button class="mobile-toc" data-action="toc">${icon('list',18)}章の目次</button>
        <div class="eyebrow">${subgroups[g]} <i></i> ${count(index,arr.length)}</div>${bookmark(m.id)}</div>
        <h1 data-read="title-0">${m.name}</h1>
        <div class="guide-audio">${audioButton()}</div>
        ${quick(m)}
        <p class="lead">${markup('lead',m.lead)}</p>
        ${g==='basics'?(m.id==='orientation'?guideJump('safety'):''):comparison(g)}
        ${m.blocks.map(([h,text],i)=>`<section class="topic"><h2>${h}</h2><p>${markup('block'+i,text)}</p></section>`).join('')}
        <section class="related"><h2>図鑑で読み比べる</h2><div>${m.related.map(name=>`<a href="${linkMuscle(byName.get(name),g==='trigger'?'point':g==='fascia'?'layer':'basic')}">${name}${icon('right',13)}</a>`).join('')}</div></section>
        ${references(m.refs)}${share()}
        <a class="next-muscle" href="${address(next.id)}"><span>次の項目</span>${next.name}${icon('arrow',19)}</a>
        ${copyright()}
      </article>
    </div>`
}
function render(automatic=false){
  lastURL=location.href
  resizer.disconnect()
  document.body.classList.remove('expanded')
  $('#header').inert=false
  if(modal.open)modal.close()
  const previous=state
  state=route()
  if(state.group==='atlas'){
    prevRoute=state.list?'region/'+state.region:state.item.id
    if(!previous||previous.group!=='atlas'||(!state.home&&!previous.list&&previous.region!==state.region&&!state.list)){
      if(['core','chest','arm','thigh'].includes(state.region))side='front'
      if(['back','shoulder','hip'].includes(state.region))side='back'
    }
    if(!points[side].some(([r])=>r===state.region))side=side==='front'?'back':'front'
    
  }
  header()
  main.className=state.group==='atlas'?'atlas-page'+(state.home?' home':''):'book-page'
  if(state.group==='atlas'){
    main.innerHTML=`${sidebar()}${bodyMap()}<div class="detail" id="reading" tabindex="-1">${state.list?indexPanel():muscleArticle()}</div>`
    zoom=1
    resizer.observe($('.stage'))
    drawMap()
  }else main.innerHTML=guidePanel()
  book.updateMeta(state.home?'map':state.list?'region/'+state.region:state.item.id)
  const box=$('.quick')
  if(box)box.addEventListener('toggle',()=>{if(box.dataset.forced){delete box.dataset.forced;return}if(box.isConnected)save('summaryOpen',box.open)})
  window.scrollTo(0,0)
  if(!automatic&&previous&&mobile.matches&&!state.home)$('#reading')?.focus({preventScroll:true})
  if(!automatic&&previous&&previous.region===state.region && previous.tab && state.tab && previous.tab!==state.tab && previous.item===state.item) {
    const tabsBar=$('.tabs')
    tabsBar.querySelector('[aria-current]')?.focus({preventScroll:true})
    const offset=tabsBar.getBoundingClientRect().top-$('#header').getBoundingClientRect().bottom
    if(offset>0)(mobile.matches?window:$('#reading')).scrollBy({top:offset,behavior:'instant'})
  }
}

const aliasGroups=[
  ['肩こり 肩凝り 首こり くびこり',['僧帽筋','肩甲挙筋','小菱形筋','大菱形筋','頭板状筋']],
  ['回旋筋腱板 腱板 ローテーターカフ インナーマッスル',['棘上筋','棘下筋','小円筋','肩甲下筋']],
  ['二の腕',['上腕三頭筋','上腕二頭筋','上腕筋']],
  ['力こぶ 力瘤',['上腕二頭筋','上腕筋']],
  ['腸腰筋',['大腰筋','腸骨筋']],
  ['ハムストリングス もも裏 太もも裏 裏もも',['半腱様筋','半膜様筋','大腿二頭筋']],
  ['大腿四頭筋 前もも 太もも前',['大腿直筋','外側広筋','内側広筋','中間広筋']],
  ['ふくらはぎ 下腿三頭筋 アキレス腱',['腓腹筋','ヒラメ筋']],
  ['すね',['前脛骨筋','長趾伸筋','長母趾伸筋']],
  ['脊柱起立筋 せきちゅうきりつきん 背筋',['腸肋筋','最長筋','棘筋']],
  ['後頭下筋群',['大後頭直筋','小後頭直筋','上頭斜筋','下頭斜筋']],
  ['咀嚼筋 あご 顎',['咬筋','側頭筋','内側翼突筋','外側翼突筋']],
  ['骨盤底筋群',['恥骨直腸筋','恥骨尾骨筋','腸骨尾骨筋','尾骨筋']],
  ['膝の裏 膝裏 ひざ裏',['膝窩筋','腓腹筋','大腿二頭筋','半膜様筋']]
]
const common={head:'頭 顔 あたま かお',neck:'首 くび 頚部',arm:'腕 うで ひじ',hand:'てのひら 手のひら 指',chest:'むね 胸 呼吸',core:'お腹 おなか 腹筋 腰',hip:'おしり お尻 臀部',thigh:'もも 太もも ひざ',back:'背中 せなか 腰 こし',shoulder:'肩 かた 肩甲骨',leg:'下腿 足首',foot:'足裏 足の裏 足指'}
function norm(s){
  return s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[・ー\s\-()]/g,'').replaceAll('臀','殿').replaceAll('頚','頸')
}
const index=[...atlas,...guides].map(m=>({
  m,names:[m.name,m.kana,m.en].filter(Boolean).map(norm),
  group:norm(m.group?groups[m.group]:regions[m.region]+common[m.region]+m.depth),
  more:norm(summaries[m.id].join(' '))+norm(aliasGroups.filter(([k,n])=>n.includes(m.name)).map(([k])=>k).join(' ')),
  fields:m.group?[['',norm([m.lead,...m.blocks.flat()].join(' '))]]:Object.entries(fields).map(([key,v])=>[key,norm(v.map(([name])=>m[name]).join(' '))])
}))
function resultList(term){
  if(!term.trim())return `<p class="minor">キーワードから探す</p><div class="keywords">${['肩こり','ふくらはぎ','ハムストリングス','骨盤底','腸腰筋','関連痛','筋膜','安全'].map(n=>`<button data-action="keyword">${n}</button>`).join('')}</div><p class="minor">全書の目次</p>${['basics','fascia','trigger'].map(g=>guideJump(chapters(g)[0].id,groups[g])).join('')}<button data-action="regions" class="jump">${icon('map')}<span>12部位の筋肉図鑑</span>${icon('right',16)}</button>`
  const words=term.trim().split(/\s+/).map(norm).filter(Boolean)
  const results=[]
  for(const d of index){
    let score=0,tab='basic'
    for(const w of words){
      if(d.names.includes(w))score+=100
      else if(d.names.some(n=>n.startsWith(w)))score+=70
      else if(d.names.some(n=>n.includes(w)))score+=50
      else if(d.more.includes(w))score+=40
      else if(d.group.includes(w))score+=25
      else{
        const field=d.fields.find(([,body])=>body.includes(w))
        if(!field){score=0;break}
        tab=field[0];score+=5
      }
    }
    if(score>0)results.push({score,m:d.m,tab})
  }
  results.sort((a,b)=>b.score-a.score)
  return `<div role="status" class="minor">検索結果　${results.length} 件</div>${results.map(({m,tab})=>`<a class="option" href="${m.group?articleLink(m):linkMuscle(m,tab)}"><div><strong>${m.name}</strong><small>${m.group?groups[m.group]:m.kana+'　'+regions[m.region]+' ／ '+tabs[tab]}</small></div>${icon('right',16)}</a>`).join('')||'<p class="empty">該当する項目がありません。短い筋名や部位名でも検索できます。</p>'}`
}
function openDialog(title,body,kind){
  modal.className=kind
  modal.innerHTML=`<div class="modal-header"><h2 id="modalTitle">${title}</h2>${btn('close','閉じる','close')}</div>${body}`
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
  $('input',modal)?.focus()
}
function searchDialog(){
  openDialog('全書を検索',`<div class="query">${icon('search')}<input autofocus aria-label="検索語" type="search" enterkeyhint="search" maxlength="96" placeholder="筋肉名・読み・英語・用語を検索"></div><div id="hits">${resultList('')}</div>`,'search-modal')
}
function showSaved(){
  openDialog('しおり',`<div class="saved-results">${saved.size?[...saved].reverse().map(id=>`<div class="saved-row">${simpleRow(byId.get(id))}${bookmark(id)}</div>`).join(''):`<div class="empty">${icon('bookmark',33)}<h3>しおりはまだありません</h3><p>筋肉名や解説の横にあるしおりを押すと、ここから読み返せます。</p></div>`}</div><p class="small-print">このブラウザに保存されます。</p>`,'saved-modal')
}
function fontDialog(){
  openDialog('本文の文字サイズ',`<div class="sizes">${['標準','大','特大'].map((x,i)=>`<button aria-pressed="${typeSize===i}" data-action="font" data-size="${i}">${x}</button>`).join('')}</div>`,'size-modal')
}
function about(){
  openDialog('解剖学全書について',`<div class="about-text"><p>${book.about}</p>
    <h3>人体図と本文の使い方</h3><p>人体図は部位を選ぶためのAI生成イラストです。細部は簡略化されており、印は施術点や筋の正確な位置を示すものではありません。筋の深さや付着部には個人差があります。本文末の参考文献で原資料を確認できます。</p>
    <h3>安全のために</h3><p>学習用の資料であり、医療専門職による監修や個別の診断は行っていません。症状の原因や刺激の適否は、本文や触察だけでは判断できません。</p>
    ${guideJump('safety')}${guideJump('consent')}
    <h3>音声で学ぶ</h3><p>「全文を聞く」は筋肉の全タブの解説や各章の本文を読みます。読み上げ設定から要約、章単位、全書の連続再生、参考文献の有無を選べます。読み上げには専門用語の読み方を登録した辞書を使います。専門用語や英語名の発音は音声によって異なります。</p>
    <h3>マナーモードで聞く</h3><p>読み上げ設定で「マナーモードでも再生」をオンにすると、内蔵音声・Meiをメディア音量で再生します。音が出ないときは、再生中にメディア音量とBluetoothなどの出力先をご確認ください。端末やブラウザによっては利用できません。</p>
    <h3>内蔵音声</h3><p>読み上げ設定で「内蔵音声・Mei」を選ぶと、端末内で日本語の音声を作ります。最初に約1.8 MBの音声データと辞書を読み込みます。対応ブラウザで利用できます。</p><p class="small-print">Open JTalk ／ HTS Voice “Mei” by MMDAgent Project Team © 2009–2013 Nagoya Institute of Technology （<a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">CC BY 3.0</a>）<br><a href="${root}voice/credits.txt" target="_blank" rel="noopener noreferrer">音声エンジン・辞書のライセンス一覧</a></p>
    <h3>設定としおり</h3><p>しおり、文字サイズ、読み上げの設定と再生位置はお使いのブラウザに保存します。閲覧データを消去すると初期状態に戻ります。</p><p class="small-print">© KASAI SOLUTIONS</p></div>`,'about-modal')
}
function toggle(id){
  if(saved.has(id))saved.delete(id)
  else saved.add(id)
  const stored=save('bookmarks',[...saved])
  $('#bmDot').hidden=!saved.size
  $$('.mark').filter(b=>b.dataset.item===id).forEach(b=>{
    b.setAttribute('aria-pressed',saved.has(id))
    b.title=saved.has(id)?'しおりを外す':'しおりを追加'
    b.setAttribute('aria-label',b.title)
  })
  if(modal.open&&modal.classList.contains('saved-modal'))showSaved()
  else notice(!stored?'保存はこのページを開いている間のみ有効です':saved.has(id)?'しおりに追加しました':'しおりを外しました')
}
async function copyAddress(){
  const url=(state.item.group?articleLink(state.item):linkMuscle(state.item,state.tab))
  try{await navigator.clipboard.writeText(url);notice('リンクをコピーしました')}
  catch{openDialog('ページのリンク',`<input class="copy" readonly value="${esc(url)}">`,'copy-modal');$('.copy').select()}
}
function action(id,el){
  switch(id){
    case 'save':return toggle(el.dataset.item)
    case 'listen':return audioSettings()
    case 'full':case 'simple':return playArticle(id)
    case 'audio-start':return startSettings()
    case 'audio-resume':return resumeLast()
    case 'audio-pause':return reader.toggle()
    case 'audio-end':return reader.stop()
    case 'audio-back':return reader.move(-1)
    case 'audio-next':return reader.move(1)
    case 'audio-prev-chapter':return reader.chapter(-1)
    case 'audio-next-chapter':return reader.chapter(1)
    case 'audio-follow':return reader.configure({follow:!reader.preferences.follow})
    case 'audio-home':return focusSpeech(reader.current(),true)
    case 'search':return searchDialog()
    case 'compare':return showComparison(el.dataset.group,el.dataset.region)
    case 'saved':return showSaved()
    case 'about':return about()
    case 'close':return modal.close()
    case 'text':return fontDialog()
    case 'font':
      typeSize=Number(el.dataset.size)
      document.documentElement.dataset.type=typeSize
      save('type',typeSize);modal.close();return
    case 'regions':return openDialog('部位から探す',`<div class="region-picker">${regionButtons()}</div>`,'region-modal')
    case 'toc':return openDialog(groups[state.group],toc(),'toc-modal')
    case 'keyword':
      $('.query input').value=el.textContent;$('.query input').focus()
      $('#hits').innerHTML=resultList(el.textContent);return
    case 'depth':
      $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===el))
      $('#muscle-results').innerHTML=regionList(el.dataset.depth)
      $('.detail').scrollTop=0;return
    case 'front':case 'back':return changeSide(id)
    case 'expand':return expandMap()
    case 'reset':case 'plus':case 'minus':
      zoom=id==='reset'?1:Math.min(2.5,Math.max(1,zoom+(id==='plus'?0.25:-0.25)))
      return positionMap()
    case 'copy':return copyAddress()
  }
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-action]')
  const a=e.target.closest('a[href]')
  if(el)action(el.dataset.action,el)
  if(a&&!a.hasAttribute('target')&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
    if(a.id==='skip'){e.preventDefault();$('#reading').focus();return}
    if(modal.open)modal.close()
    const dest=a.getAttribute('href')
    if(dest.startsWith(root)){e.preventDefault();visit(dest)}
  }
  if(e.target===modal){
    const r=modal.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
  }
})
document.addEventListener('input',e=>{if(e.target.matches('.query input')){$('#hits').innerHTML=resultList(e.target.value);$('#hits').scrollTop=0}})
document.addEventListener('keydown',e=>{
  if(e.isComposing)return
  if(e.key==='Escape'&&!modal.open&&$('.map.wide'))expandMap(false)
  if(e.key==='/'&&!modal.open&&!e.ctrlKey&&!e.altKey&&!e.metaKey){e.preventDefault();searchDialog()}
  if(e.target.matches('.query input')){
    if(e.key==='Enter')$('#hits a')?.click()
    if(e.key==='ArrowDown'){$('#hits a')?.focus();e.preventDefault()}
  }
})
main.addEventListener('pointerdown',e=>{
  const view=e.target.closest('.viewer.pan')
  if(!view||e.target.closest('a')||!e.isPrimary)return
  dragging={x:e.clientX-offset.x,y:e.clientY-offset.y}
  view.setPointerCapture(e.pointerId)
})
main.addEventListener('pointermove',e=>{
  if(!dragging||!e.isPrimary)return
  offset={x:e.clientX-dragging.x,y:e.clientY-dragging.y};positionMap()
})
for(const ev of ['pointerup','pointercancel','lostpointercapture'])main.addEventListener(ev,()=>dragging=null)
let lastURL=location.href
function historyChange(){
  if(lastURL===location.href)return
  if(reader.current().status!=='idle')reader.stop()
  render()
}
window.addEventListener('popstate',historyChange)
window.addEventListener('hashchange',historyChange)
window.addEventListener('pagehide',()=>reader.stop())
mobile.addEventListener('change',header)
window.addEventListener('storage',e=>{
  if(e.key==='kaibo.bookmarks'){
    saved.clear()
    for(const id of [].concat(read('bookmarks',[])))if(byId.has(id))saved.add(id)
    $('#bmDot').hidden=!saved.size
    $$('.mark').forEach(b=>{b.outerHTML=bookmark(b.dataset.item)})
    if(modal.open&&modal.classList.contains('saved-modal'))showSaved()
  }
})

const player=$('#player')
const reader=spoken.create({receive:updatePlayer,read,save})
function audioButton(){
  return `<div class="audio-launch"><button class="full-audio" data-action="full">${icon('play',15)}全文を聞く</button><button class="audio-more" data-action="listen" aria-label="再生範囲や速度を設定" title="再生範囲や速度を設定">${icon('settings',17)}</button></div>`
}
function quick(m){
  return `<div class="brief"><details class="quick" ${read('summaryOpen',true)?'open':''}>
     <summary>${icon('down',16)}かんたん要約</summary>
     <ol>${summaries[m.id].map((s,i)=>`<li><b>${m.group?String(i+1).padStart(2,'0'):['働き','周り','注意'][i]}</b><p>${markup('sum'+i,s)}</p></li>`).join('')}</ol>
  </details><button class="short-audio" data-action="simple">${icon('sound',16)}要約を聞く</button></div>`
}
function playArticle(mode){
  const current=reader.current()
  if(current.status!=='idle'&&current.request.mode===mode&&state.item===current.m){reader.toggle();return}
  reader.start({id:state.item.id,mode,scope:'one'})
}
function rateOptions(){
  return spoken.rates.map(n=>`<option value="${n}" ${n===reader.preferences.rate?'selected':''}>${n}倍</option>`).join('')
}
function voiceOptions(){
  const internal=reader.builtIn?`<option value="${reader.builtIn}" ${reader.preferences.voice===reader.builtIn?'selected':''}>内蔵音声・Mei</option>`:''
  return '<option value="">日本語・自動選択</option>'+internal+reader.voices().map(v=>`<option value="${esc(v.voiceURI)}" ${v.voiceURI===reader.preferences.voice?'selected':''}>${esc(v.name)}</option>`).join('')
}
function audioSettings(){
  const now=reader.current()
  const m=now.m||state.item||muscles[state.region][0]
  const prev=read('resume',null)
  const group=m.group?groups[m.group]:regions[m.region]
  const {follow,refs,media}=reader.preferences
  const request=now.request||{id:m.id,scope:state.list?'section':'one',mode:'full'}
  const pos=book.all.indexOf(m)
  const plan={one:'この記事のみ',section:group+'を最初から（'+spoken.playlist(m.id,'section').length+'項目）',onward:'ここから最後まで（'+(book.all.length-pos)+'項目）',book:'全書を最初から（全'+book.all.length+'項目）'}
  const last=prev&&byId.has(prev.id)&&spoken.playlist(prev.id,prev.scope)[prev.at]
  const active=now.status!=='idle'
  const resume=reader.available&&(active||last)
  openDialog('読み上げ設定',`<div id="audio-options" data-id="${m.id}" data-active="${active}">
    <p class="audio-article">${icon('book',17)}${esc(m.name)}</p>
    <fieldset><legend>読み上げる内容</legend><div class="audio-mode">${['full','simple'].map(mode=>`<label><input type="radio" name="mode" value="${mode}" ${mode===request.mode?'checked':''}><span>${mode==='simple'?'かんたん要約':'全文'}</span></label>`).join('')}</div></fieldset>
    <label class="sound-input">再生範囲<select id="scope">${Object.entries(plan).map(([k,title])=>`<option value="${k}" ${request.scope===k?'selected':''}>${title}</option>`).join('')}</select></label>
    ${reader.supportsMedia?`<div class="media-mode">
      <label class="check"><input type="checkbox" id="media-output" aria-describedby="media-help" ${media?'checked':''}>マナーモードでも再生</label>
      <p id="media-help">内蔵音声・Meiを使います。端末のメディア音量で調節してください。</p></div>`:''}
    <div class="audio-grid"><label class="sound-input">速度<select id="speed">${rateOptions()}</select></label>
    <label class="sound-input">読み上げ音声<select id="voices">${voiceOptions()}</select></label></div>
    <label class="check"><input type="checkbox" id="follow" ${follow?'checked':''}>読んでいるところまで自動でスクロール</label>
    <label class="check"><input type="checkbox" id="readrefs" ${refs?'checked':''} ${request.mode==='simple'?'disabled':''}>全文に参考文献の題名・出典を含める</label>
    <p class="small-print">全書は基礎と安全、筋膜、トリガーポイント、筋肉図鑑の順です。${reader.builtIn?'内蔵音声は初回に約1.8 MBを読み込みます。':'音声は端末やブラウザの日本語読み上げ機能を使います。'}</p>
    ${reader.available?'':'<p class="voice-error">この環境では音声読み上げが利用できません。</p>'}
    ${resume?`<button class="resume" data-action="audio-resume">${icon('play',14)}<span>${active?'現在の文から再開':'前回の続きから再生'}
      ${active?'':`<small>${esc(last.name)} ／ ${prev.mode==='full'?'全文':'要約'}</small>`}
      <small>読み上げる内容と範囲はそのまま</small></span>${icon('right',16)}</button>`:''}
    <button class="start-audio" data-action="audio-start" ${reader.available?'':'disabled'}>${icon('play',18)}${resume?'選んだ範囲の先頭から再生':'読み上げを開始'}</button>
  </div>`,'audio-settings')
  syncMediaOption()
}
function syncMediaOption(){
  const box=$('#media-output'),select=$('#voices')
  if(!box||!select)return
  if(box.checked){
    if(!select.disabled)select.dataset.preferred=select.value
    select.value=reader.builtIn
  }else if(select.disabled){
    select.value=select.dataset.preferred||''
    if(select.selectedIndex<0)select.value=''
  }
  select.disabled=box.checked
}
function playbackOptions(){
  const voices=$('#voices')
  const media=Boolean($('#media-output')?.checked)
  const voice=media?voices.dataset.preferred||'':voices.value
  return {rate:Number($('#speed').value),voice,media,follow:$('#follow').checked}
}
function startSettings(){
  const id=$('#audio-options').dataset.id
  const mode=$('input[name=mode]:checked').value
  const scope=$('#scope').value
  if(reader.current().status!=='idle')reader.stop()
  reader.configure({...playbackOptions(),refs:$('#readrefs').checked})
  modal.close()
  reader.start({id,scope,mode})
}
function resumeLast(){
  // Playback may have advanced since the settings dialog was opened.
  const current=reader.current()
  const latest=$('#audio-options').dataset.active==='true'
    ?current.request&&{...current.request,at:current.at,position:current.position}
    :read('resume',null)
  const options=playbackOptions()
  modal.close()
  if(!latest||!byId.has(latest.id))return notice('再開できる読み上げ位置がありません。')
  if(current.status!=='idle')reader.stop()
  reader.configure(options)
  reader.start(latest)
}
if(reader.available)window.speechSynthesis?.addEventListener?.('voiceschanged',()=>{
  const select=$('#voices')
  if(modal.open&&select){const prev=select.value;select.innerHTML=voiceOptions();if(prev)select.value=prev;syncMediaOption()}
})
document.addEventListener('change',e=>{
  if(e.target.name==='mode')$('#readrefs').disabled=e.target.value==='simple'
  if(e.target.id==='media-output'){
    syncMediaOption()
    if(reader.current().status==='idle')reader.configure({media:e.target.checked})
  }
  if(e.target.id==='rate-now')reader.configure({rate:Number(e.target.value)})
  if(e.target.id==='seek')reader.seek(Number(e.target.value))
})
function clearFocus(){
  for(const el of $$('.speaking'))el.classList.remove('speaking')
}
function focusSpeech(s,force=false){
  if(!s.cue||modal.open||$('.map.wide'))return
  const follow=reader.preferences.follow||force
  const {m,cue}=s
  if(follow&&(state.item!==m||state.home&&mobile.matches||m.region&&state.tab!==cue.tab))visit(address(m.id,cue.tab),true)
  if(state.item!==m)return
  const key=cue.key
  let node
  if(key.startsWith('sum')){
    const details=$('.quick')
    if(details&&!details.open&&follow){details.dataset.forced='true';details.open=true}
  }
  if(key.startsWith('ref')){
    const refs=$('.refs')
    if(refs&&follow)refs.open=true
    node=$('[data-ref="'+key.slice(3).split('-')[0]+'"]')
  }else if(key.startsWith('related'))node=$('.related')
  else if(key==='title-1')node=$('[data-reading-heading]')
  else node=$('[data-read="'+key+'"]:not(.fields[hidden] *)')
  if(!node)return
  node.classList.add('speaking')
  if(!follow)return
  const rect=node.getBoundingClientRect()
  const top=$('#header').getBoundingClientRect().bottom+10+((node.closest('.fields')&&$('.tabs'))?$('.tabs').offsetHeight:0)
  const end=player.getBoundingClientRect().top-18
  if(rect.top<top||rect.bottom>end){
    const host=mobile.matches?window:$('#reading')
    const diff=rect.top-(top+Math.max(0,(end-top-rect.height)*0.30))
    host.scrollBy({top:diff,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  }
}
function buildDock(){
  player.innerHTML=`<div class="player-inner">
    <button class="track" data-action="audio-home" title="読み上げ中の箇所に移動"><span id="track-name"></span><small id="track-place"></small></button>
    <div class="transport">
      ${btn('audio-prev-chapter','前の記事','prev','chapter-btn',17)}
      ${btn('audio-back','前の文','left','',17)}
      ${btn('audio-pause','一時停止','pause','pause-btn',17)}
      ${btn('audio-next','次の文','right','',17)}
      ${btn('audio-next-chapter','次の記事','next','chapter-btn',17)}
    </div>
    <div class="audio-tools"><select id="rate-now" aria-label="読み上げ速度">${rateOptions()}</select>
    ${btn('audio-follow','自動スクロール','scan','follow-btn',19)}${btn('listen','音声の設定','settings','',19)}${btn('audio-end','読み上げ終了','close','',20)}</div>
    <input id="seek" type="range" aria-label="記事内の再生位置" min="0" value="0">
    <div class="voice-error" role="status" hidden></div></div>`
}
function updatePlayer(s,move){
  if(move||s.status==='idle'||s.status==='error')clearFocus()
  const idle=s.status==='idle'
  player.hidden=idle
  document.body.classList.toggle('listening',!idle)
  if(idle){player.innerHTML='';return}
  if(!$('#seek'))buildDock()
  const {m,at,total,position,cue,length,status,request}=s
  const active=status==='playing'
  const line=status==='error'?'再生できません':status==='paused'?'一時停止中':s.loading?'音声を準備中':request.mode==='simple'?'要約':cue.label||'全文'
  $('#track-name').textContent=m.name
  player.classList.toggle('loading',s.loading)
  $('#track-name').title=s.localMode?'内蔵音声・Mei':'端末の音声'
  $('#track-place').textContent=`${total>1?(at+1)+' / '+total+'　':''}${line}　${position+1} / ${length}`
  $('.pause-btn').innerHTML=icon(active?'pause':'play',17)
  const label=active?'一時停止':status==='error'?'もう一度再生':'再開'
  $('.pause-btn').title=label;$('.pause-btn').setAttribute('aria-label',label)
  for(const btn of $$('.chapter-btn'))btn.hidden=total===1
  $('[data-action="audio-prev-chapter"]').disabled=at===0
  $('[data-action="audio-next-chapter"]').disabled=at===total-1
  $('[data-action="audio-back"]').disabled=position===0&&at===0
  $('[data-action="audio-next"]').disabled=position===length-1&&at===total-1
  $('.follow-btn').setAttribute('aria-pressed',reader.preferences.follow)
  const slider=$('#seek')
  if(!slider.matches(':active')){
    slider.max=length-1;slider.value=position
    slider.setAttribute('aria-valuetext',`${length}文中 ${position+1}文目`)
  }
  $('#rate-now').value=reader.preferences.rate
  const warning=$('.voice-error',player)
  warning.hidden=!s.issue
  warning.textContent=s.issue
  if(move)focusSpeech(s)
}
modal.addEventListener('close',()=>{const s=reader.current();if(s.status==='playing')focusSpeech(s)})


render()
})()

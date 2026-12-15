// Run node tools/build.cjs after changing article content. No dependencies required.
const fs = require('node:fs')
const path = require('node:path')
const {createHash} = require('node:crypto')
const assert = require('node:assert/strict')
process.chdir(path.join(__dirname,'..'))
global.window = {atlas:[],guides:[],sources:[]}
const content = ['data/cranial','data/shoulder','data/torso','data/arms','data/hip','data/legs','data/guide','summaries','model']
for(const file of content)require('../'+file+'.js')
const {atlas,guides,summaries,book}=window
const {all,byId,regions,groups,fields,origin,pathFor,citations,esc,metadata,about}=book
assert.equal(byId.size,all.length)
assert.equal(all.length,Object.keys(summaries).length)
for(const m of all){
  assert.match(m.id,/^[a-z-]+$/)
  assert.equal(summaries[m.id].length,3)
  assert.ok(summaries[m.id].every(t=>t.length>=8&&t.endsWith('。')),m.id)
  assert.ok(m.refs.every(url=>citations.has(url)),m.id)
  if(m.region)assert(fields.every(([key])=>m[key]))
}
const urls=['map',...Object.keys(regions).map(r=>'region/'+r),...byId.keys()]
const groupKeys=['basics','fascia','trigger']
const link=(id,label)=>`<a href="${origin+pathFor(id)}">${esc(label||byId.get(id).name)}</a>`
const regionLink=r=>link('region/'+r,regions[r])
const list=arr=>`<ul>${arr.map(v=>`<li>${v}</li>`).join('')}</ul>`
const groupContents=g=>list(guides.filter(v=>v.group===g).map(v=>link(v.id)))
function contents(id){
  if(id==='map')return `<h1>解剖学全書</h1><p>${about}</p><h2>筋肉図鑑</h2>${list(Object.keys(regions).map(regionLink))}${groupKeys.map(g=>`<h2>${groups[g]}</h2>${groupContents(g)}`).join('')}`
  if(id.startsWith('region/')){
    const r=id.slice(7)
    return `<h1>${regions[r]}の筋肉一覧</h1>${list(atlas.filter(m=>m.region===r).map(m=>link(m.id)+'（'+m.kana+'・'+m.depth+'）<p>'+esc(summaries[m.id][0])+'</p>'))}`
  }
  const m=byId.get(id)
  const body=m.group?
    `<p>${esc(m.lead)}</p>${m.blocks.map(([heading,p])=>`<h2>${esc(heading)}</h2><p>${esc(p)}</p>`).join('')}<h2>図鑑で読み比べる</h2>${list(m.related.map(n=>link(atlas.find(x=>x.name===n).id)))}`:
    fields.map(([k,h])=>`<h2>${h}</h2><p>${esc(m[k])}</p>`).join('')
  return `<article><h1>${esc(m.name)}</h1>${m.group?'':`<p>${m.kana} ／ ${esc(m.en)} ／ ${m.depth}</p>`}
  <h2>かんたん要約</h2>${list(summaries[m.id].map(esc))}${body}
  <details><summary>参考文献</summary>${list(m.refs.map(url=>`<a href="${esc(url)}" rel="noopener noreferrer">${esc(citations.get(url).title)}</a>`))}</details>
  <h2>${m.group?groups[m.group]:regions[m.region]}の目次</h2>${m.group?groupContents(m.group):regionLink(m.region)}</article>`
}
// Use stable per-file URLs so returning readers do not mix stale scripts with a newer UI.
const assets=new Map()
function asset(file){
  if(!assets.has(file)){
    const version=createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0,12)
    assets.set(file,file+'?v='+version)
  }
  return assets.get(file)
}
function html(id){
  const {title,url,tags,ld}=metadata(id)
  const pre=id==='map'?'./':'../'
  const js=[...content,'readings','speech','icons','app']
  const c=contents(id)
  const nav=id==='map'?'':link('map','解剖学全書')+'　'+(byId.get(id)?.region?regionLink(byId.get(id).region):'')
  return `<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <title>${esc(title)}</title>
  <link rel="canonical" href="${url}">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <meta name="author" content="KASAI SOLUTIONS">
  <meta name="theme-color" content="#ffffff">
  <meta name="apple-mobile-web-app-title" content="解剖学全書">
  ${Object.entries(tags).map(([key,value])=>`<meta ${key.startsWith('og:')?'property':'name'}="${key}" content="${esc(value)}">`).join('\n  ')}
  <link rel="icon" href="${pre}favicon.ico" sizes="16x16 32x32 48x48">
  ${[16,32,48,192,512].map(n=>`<link rel="icon" type="image/png" sizes="${n}x${n}" href="${pre}assets/icon-${n}.png">`).join('\n  ')}
  <link rel="apple-touch-icon" sizes="180x180" href="${pre}assets/icon-180.png">
  <link rel="manifest" href="${pre}manifest.webmanifest">
  <link rel="sitemap" type="application/xml" href="${pre}sitemap.xml">
  ${!byId.get(id)?.group?`<link rel="preload" href="${pre}atlas.webp" as="image">`:''}
  <link rel="stylesheet" href="${pre}${asset("style.css")}">
  <link rel="stylesheet" href="${pre}${asset("reading.css")}">
  <script type="application/ld+json" id="structured">${ld}</script>
  <script>window.atlas=[];window.sources=[];window.guides=[]</script>
  ${js.map(f=>`<script src="${pre}${asset(f+".js")}" defer></script>`).join('\n  ')}
</head>
<body>
  <a href="#reading" id="skip">本文へ移動</a>
  <header id="header"><a class="brand" href="${pre}"><img width="39" height="39" src="${pre}assets/icon-192.png" alt="">解剖学全書</a></header>
  <main id="main" class="static-view"><div id="reading" tabindex="-1"><nav>${nav}</nav>${c}<p>学習用資料です。診断や治療の判断には医療機関での評価が必要です。</p><small>© KASAI SOLUTIONS</small></div></main>
  <aside id="player" aria-label="音声プレーヤー" hidden></aside>
  <dialog id="modal" aria-labelledby="modalTitle"></dialog>
  <div id="notice" role="status" aria-live="polite"></div>
</body>
</html>
`
}
for (const dir of ['articles','region'])fs.mkdirSync(dir,{recursive:true})
for(const id of urls){
  const source=html(id)
  assert(!source.includes('undefined'),id)
  fs.writeFileSync(pathFor(id)||'index.html',source)
}
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(id=>`  <url><loc>${origin+pathFor(id)}</loc></url>`).join('\n')}
</urlset>
`)
console.log(urls.length,'static pages and sitemap built.')


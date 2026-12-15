'use strict'
;(() => {
  const {atlas,guides,summaries,sources}=window
  const regions = {
    head:'頭部・顔面', neck:'頸部', shoulder:'肩・肩甲帯', back:'背部・腰部',
    chest:'胸部・呼吸', core:'腹部・骨盤底', arm:'上腕・前腕', hand:'手・手指',
    hip:'股関節・殿部', thigh:'大腿・膝', leg:'下腿・足関節', foot:'足部・足趾'
  }
  const groups={atlas:'筋肉図鑑',fascia:'筋膜',trigger:'トリガーポイント',basics:'基礎と安全'}
  const fields=[
    ['origin','起始','basic'],['insertion','停止','basic'],['action','作用','basic'],['nerve','支配神経','basic'],
    ['landmark','位置と触察の目印','layer'],['fascia','筋膜・周囲の組織','layer'],
    ['trigger','圧痛と関連痛','point'],['care','施術時の注意','point']
  ]
  const all=[...guides,...atlas]
  const byId=new Map(all.map(m=>[m.id,m]))
  const citations = new Map(sources.map(s=>[s.url,s]))
  const origin='https://uni-tadayasu.github.io/kaibougaku/'
  const root=typeof document==='undefined'?origin:new URL('.',document.currentScript.src).href
  const esc=text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const about='マッサージとリラクゼーションのための解剖学全書。全身12部位の筋肉・筋群165項目と22本の解説を、やさしい要約と日本語の音声で学べます。人体図から筋肉の働き、筋膜、トリガーポイント、施術時の注意を調べられます。'
  const pathFor=id=>!id||id==='map'?'':id.startsWith('region/')?id+'.html':'articles/'+id+'.html'
  function address(id,tab) {
    return root+pathFor(id)+(tab==='layer'||tab==='point'?'#'+tab:'')
  }
  function resolve(addr) {
    const u=new URL(addr,root)
    const relative=u.href.slice(root.length).split(/[?#]/)[0]
    const [anchor,section]=u.hash.slice(1).split('/')
    // Existing bookmarks from the first release use the fragment for the entire route.
    if(absoluteRoot(relative)&&byId.has(anchor))return [anchor,section]
    if(absoluteRoot(relative)&&anchor==='region'&&Object.hasOwn(regions,section))return ['region/'+section]
    const key=relative.replace(/^articles\//,'').replace(/\.html$/,'')
    if(byId.has(key))return [key,anchor]
    if(key.startsWith('region/')&&Object.hasOwn(regions,key.slice(7)))return [key]
    return ['map']
  }
  function absoluteRoot(path){return path===''||path==='index.html'}
  function metadata(id) {
    const m=byId.get(id)
    const url=origin+pathFor(id),home=!id||id==='map'
    const region=m&&m.region||(!home&&id.startsWith('region/')?id.slice(7):'')
    let title='解剖学全書｜筋肉・筋膜・トリガーポイントを図と音声で学ぶ',description=about
    if(m){
      title=m.group?m.name+'｜'+groups[m.group]+'｜解剖学全書':m.name+'の働き・起始停止・筋膜と関連痛｜解剖学全書'
      description=m.group?summaries[id].join(''):`${m.name}（${m.kana}）の解説。${summaries[id][0]}${summaries[id][1]}起始・停止、作用、支配神経、圧痛や関連痛、施術時の注意を音声でも確認できます。`
    }else if(region){
      const set=atlas.filter(a=>a.region===region)
      title=regions[region]+'の筋肉一覧｜解剖学全書'
      description=`${regions[region]}の筋肉・筋群${set.length}項目を収録。${set.slice(0,3).map(a=>a.name).join('、')}などを浅層から深層まで調べられます。働きや触察の目印、筋膜、関連痛の解説と日本語読み上げに対応。`
    }
    const publisher={'@type':'Organization',name:'KASAI SOLUTIONS',logo:{'@type':'ImageObject',url:origin+'assets/icon-512.png'}}
    const image=origin+'assets/og.jpg'
    const page={'@type':m?'Article':home?'WebSite':'CollectionPage',url,name:home?'解剖学全書':title,inLanguage:'ja',description,image,publisher}
    const graph=[page]
    if(m)Object.assign(page,{headline:m.name,articleSection:region?regions[region]:groups[m.group],mainEntityOfPage:url,citation:m.refs})
    if(!home){
      const crumbs=[['解剖学全書',origin]]
      if(m&&region)crumbs.push([regions[region],origin+pathFor('region/'+region)])
      crumbs.push([m?m.name:regions[region],url])
      graph.push({'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))})
    }
    const tags={'description':description,'og:site_name':'解剖学全書','og:type':m?'article':'website','og:locale':'ja_JP','og:title':title,'og:description':description,'og:url':url,'og:image':image,'og:image:width':'1200','og:image:height':'630','og:image:type':'image/jpeg','og:image:alt':'解剖学全書　筋肉・筋膜・トリガーポイント','twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description,'twitter:image':image,'twitter:image:alt':'解剖学全書　筋肉・筋膜・トリガーポイント'}
    return {title,url,tags,ld:JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}
  }
  function updateMeta(id){
    const {title,url,tags,ld}=metadata(id)
    document.title=title
    document.querySelector('link[rel="canonical"]').href=url
    for(const [k,v] of Object.entries(tags))document.querySelector(`meta[${k.startsWith('og:')?'property':'name'}="${k}"]`).content=v
    document.querySelector('#structured').textContent=ld
  }
  window.book={regions,groups,fields,all,byId,citations,origin,root,esc,about,pathFor,address,resolve,metadata,updateMeta}
})()

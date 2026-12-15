// 肩甲帯から背部へ。付着部は代表的な範囲で、解剖学的な変異を含む。
;(() => {
  const bibliography = []
  function source(publisher, title, url) {
    bibliography.push({url, title, publisher})
    return url
  }
  const uams = (title, key) => source('University of Arkansas for Medical Sciences', title, 'https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/muscle-tables/' + key + '/')
  const ken = (title, key) => source('Kenhub', title, 'https://www.kenhub.com/en/library/anatomy/' + key)
  const pub = (title, id) => source('PubMed', title, 'https://pubmed.ncbi.nlm.nih.gov/' + id + '/')
  const pmc = (title, id) => source('PubMed Central', title, 'https://pmc.ncbi.nlm.nih.gov/articles/PMC' + id + '/')
  const anatomy = uams('Muscles of the Back Region', 'muscles-of-the-back-region')
  const limb = uams('Muscles of the Upper Limb', 'muscles-of-the-upper-limb')
  const shoulderSpace = ken('Fascias and spaces of the shoulder girdle', 'fascias-and-spaces-of-the-shoulder-girdle-region')
  const coracoid = ken('Clavipectoral fascia', 'the-clavipectoral-fascia')
  const subclavius = ken('Subclavius muscle', 'subclavius-muscle')
  const rhomboids = ken('Rhomboid muscles', 'rhomboid-muscles')
  const anterior = ken('Serratus anterior muscle', 'serratus-anterior-muscle')
  const posterior = ken('Serratus posterior muscles', 'serratus-posterior-muscles')
  const lat = ken('Latissimus dorsi muscle', 'latissimus-dorsi-muscle')
  const deep = ken('Deep back muscles', 'intrinsic-back-muscles')
  const semiCap = ken('Semispinalis capitis muscle', 'semispinalis-capitis-muscle')
  const semiCer = ken('Semispinalis cervicis muscle', 'semispinalis-cervicis-muscle')
  const semiTho = ken('Semispinalis thoracis muscle', 'semispinalis-thoracis-muscle')
  const intrinsic = source('TeachMeAnatomy','The Intrinsic Back Muscles','https://teachmeanatomy.info/BACK/MUSCLES/INTRINSIC/')
  const middle = source('TeachMeAnatomy','The Intermediate Back Muscles','https://teachmeanatomy.info/BACK/MUSCLES/INTERMEDIATE/')
  const cuff = source('TeachMeAnatomy','The Intrinsic Muscles of the Shoulder','https://teachmeanatomy.info/upper-limb/muscles/shoulder/Intrinsic/')
  const palpation = pub('Interrater Agreement of Manual Palpation for Identification of Myofascial Trigger Points', '28098584')
  const upperPain = pub('Referred pain from trapezius muscle trigger points shares similar characteristics with chronic tension type headache', '16919982')
  const mechanics = pub('Kinesiologic considerations for targeting activation of scapulothoracic muscles – part 2: trapezius', '30797676')
  const levatorPain = pub('Levator scapulae syndrome: an anatomic-clinical study', '8374486')
  const linked = pub('Levator scapulae and rhomboid minor are united', '35367623')
  const infraPain = pub('Referred Pain Patterns of the Infraspinatus Muscle Elicited by Deep Dry Needling and Manual Palpation', '28266871')
  const shoulderPain = pmc('High prevalence of shoulder girdle muscles with myofascial trigger points in patients with shoulder pain', '3146907')
  const footprint = pmc('Rotator cuff tear patterns: MRI appearance and its surgical relevance', '10899560')
  const posteriorRole = pub('Serratus posterior muscles: anatomy, clinical relevance, and function', '11424195')
  const fascia = pmc('The thoracolumbar fascia: anatomy, function and clinical considerations', '3512278')
  const lumbarPain = pub('Comparison of location, depth, quality, and intensity of experimentally induced pain in 6 low back muscles', '25098553')
  const fascialPain = pub('Sensory findings after stimulation of the thoracolumbar fascia with hypertonic saline suggest its contribution to low back pain', '24076047')
  const neckPain = pub('Pain-induced changes in the activity of the cervical extensor muscles evaluated by muscle functional magnetic resonance imaging', '21415716')
  const danger = source('総務省消防庁','救急車利用マニュアル・ためらわず救急車を呼んでほしい症状','https://www.fdma.go.jp/publication/portal/items/portal002_japanese121.pdf#page=3')
  const nerveRoot = source('日本整形外科学会','頚椎症性神経根症','https://www.joa.or.jp/public/sick/condition/cervical_radiculopathy.html')
  const tear = source('日本整形外科学会','肩腱板断裂','https://www.joa.or.jp/public/sick/condition/rotator_cuff_tear.html')
  const redShoulder = source('NHS','Shoulder pain','https://www.nhs.uk/symptoms/shoulder-pain/')
  const redBack = source('Cambridge University Hospitals','Back pain','https://www.cuh.nhs.uk/patient-information/back-pain/')

  window.atlas.push(
    {
      id:'trapezius', region:'shoulder', name:'僧帽筋', kana:'そうぼうきん', en:'Trapezius', depth:'浅層',
      origin:'後頭骨の上項線内側部・外後頭隆起、項靱帯、C7〜T12の棘突起と棘上靱帯。',
      insertion:'上部は鎖骨外側1/3、中部は肩峰と肩甲棘、下部は肩甲棘の内側端付近。',
      nerve:'運動は副神経（第XI脳神経）。固有感覚には頸神経C3・C4が関わる。',
      action:'上部は鎖骨を引き上げ、中部は肩甲骨を背骨に寄せ、下部は肩甲骨を引き下げる。腕を上げるときは上部と下部が前鋸筋と協調し、肩甲骨の関節窩を上に向ける（上方回旋）。',
      landmark:'首すじから肩先へ下るのが上部、肩甲棘の高さで横に走るのが中部、胸椎下部から肩甲棘へ斜めに上るのが下部。肩をすくめる動きだけでは中部・下部の役割は見えにくい。',
      fascia:'肩甲棘の上縁に僧帽筋、下縁に三角筋後部が付く。肩甲骨の内側では、僧帽筋の下に肩甲挙筋と菱形筋が重なる。',
      trigger:'上部の圧痛点から同じ側の首の後外側に痛みが広がり、慢性緊張型頭痛の人ではこめかみにも響いたという小規模研究がある。頭痛のない人にも首への関連痛はみられた。',
      care:'肩こりに伴う頭痛でも、突然の激しい頭痛、ろれつが回らない、片側に力が入らないときは施術を中止し、直ちに119番。',
      refs:[anatomy,mechanics,upperPain,danger]
    },
    {
      id:'levator-scapulae', region:'shoulder', name:'肩甲挙筋', kana:'けんこうきょきん', en:'Levator scapulae', depth:'中間層',
      origin:'C1〜C4の横突起。下位では主に後結節から起こる。',
      insertion:'肩甲骨の上角から肩甲棘の付け根までの内側縁。',
      nerve:'肩甲背神経（主にC5）と頸神経C3・C4の枝。',
      action:'肩甲骨を挙上・下方回旋させる。肩甲骨が固定されると、首を同じ側へ傾けたり回したりするのを助ける。',
      landmark:'肩甲骨の内側縁を上へたどった角が上角。ここから上位頸椎へ縦に近い角度で走る。肩先に向かう僧帽筋上部との違いは、停止する骨の位置にある。',
      fascia:'下部は僧帽筋に覆われる。小菱形筋との間には結合組織の橋があり、上角周囲には滑液包がみられることもある。',
      trigger:'肩甲骨上角の痛みを訴えた若年女性22人の報告では、痛みが首や肩へ広がる例があり、腕まで及ぶ例は少なかった。上角の圧痛には滑液包も関わり得る。',
      care:'骨の角に圧を集中させない。首の動きで腕から指先までしびれる場合は、頸椎の神経根の問題も考えて医療機関での評価を優先する。',
      refs:[anatomy,linked,levatorPain,nerveRoot]
    },
    {
      id:'rhomboid-minor', region:'shoulder', name:'小菱形筋', kana:'しょうりょうけいきん', en:'Rhomboid minor', depth:'中間層',
      origin:'項靱帯の下部、C7・T1の棘突起。',
      insertion:'肩甲棘の付け根にあたる肩甲骨内側縁。',
      nerve:'肩甲背神経（主にC5）。',
      action:'肩甲骨を内転し、挙上・下方回旋を助ける。肩甲骨の内側縁を胸郭上で支える。',
      landmark:'肩甲棘を肩峰から背骨の方向へたどった内側端が目印。その高さから少し上内側へ向かう短い帯で、上には肩甲挙筋、下には大菱形筋が並ぶ。',
      fascia:'僧帽筋中部の下にあり、肩甲挙筋と一続きの結合組織に包まれる部分がある。境界が手触りで明確に分かれるとは限らない。',
      trigger:'肩甲棘の内側端に限局する圧痛は、僧帽筋下部の腱の付着域とも重なる。肩を寄せたときの痛みと、首の向きを変えたときの痛みを分けて捉える。',
      care:'肩甲骨の縁に指を引っ掛けて深く押し込まない。痛みが腕や手のしびれを伴って続くときは神経の評価も必要になる。',
      refs:[anatomy,rhomboids,linked,palpation,nerveRoot]
    },
    {
      id:'rhomboid-major', region:'shoulder', name:'大菱形筋', kana:'だいりょうけいきん', en:'Rhomboid major', depth:'中間層',
      origin:'T2〜T5の棘突起。',
      insertion:'肩甲棘の付け根から下角にかけての肩甲骨内側縁。',
      nerve:'肩甲背神経（主にC5）。',
      action:'肩甲骨を背骨側へ引き、下角を内側へ向ける下方回旋を助ける。前方に伸ばした腕を引き戻すときに働く。',
      landmark:'小菱形筋より幅広く、胸椎から肩甲骨内側縁に向けて斜め下に走る。肩甲骨と背骨の間には、より表面を横切る僧帽筋もある。',
      fascia:'僧帽筋の深層で上後鋸筋と固有背筋の上を覆う。肩甲骨の内側縁では、肋骨側に付く前鋸筋の停止部と近接する。',
      trigger:'肩甲骨の間の圧痛が腕を前へ伸ばすと変化しても、大菱形筋だけが伸ばされるわけではない。痛む場所が肩甲骨と一緒に移るか、肋骨上に残るかも記録の手がかりになる。',
      care:'動作に関係なく突然強い胸背部痛が現れたときや、急な息苦しさがあるときは、筋肉の痛みとみなさず直ちに119番。',
      refs:[anatomy,rhomboids,posterior,palpation,danger]
    },
    {
      id:'serratus-anterior', region:'shoulder', name:'前鋸筋', kana:'ぜんきょきん', en:'Serratus anterior', depth:'中間層',
      origin:'第1〜8または第9肋骨の外側面。',
      insertion:'肩甲骨の肋骨面にある内側縁。上角と下角にも広がる。',
      nerve:'長胸神経（C5〜C7）。',
      action:'肩甲骨を胸郭に沿って前方へ送り（外転）、内側縁が浮かないように保つ。下部線維は下角を外側へ引き、腕の挙上に必要な上方回旋をつくる。',
      landmark:'脇の下で大胸筋と広背筋に挟まれる部分には、肋骨に沿って並ぶ鋸歯状の筋束がある。筋の大部分は肩甲骨と胸郭の間に回り込む。',
      fascia:'下方では外腹斜筋の筋束と交互に並ぶ。肩甲骨の裏側では肩甲下筋と向かい合い、両筋の間に滑走面がある。',
      trigger:'脇腹の一点が痛むとき、物を前へ押す動作と呼吸・咳のどちらで変化するかを区別する。肋骨や肋間筋が近く、側胸部の圧痛だけでは前鋸筋に絞れない。',
      care:'表面を走る長胸神経に配慮し、側胸部の強圧は避ける。新たに肩甲骨の内側縁が大きく浮き、腕を上げにくいときは医療機関へ。',
      refs:[anatomy,anterior,mechanics,shoulderSpace,redShoulder]
    },
    {
      id:'pectoralis-minor', region:'shoulder', name:'小胸筋', kana:'しょうきょうきん', en:'Pectoralis minor', depth:'深層',
      origin:'第3〜5肋骨の肋軟骨に近い前面。',
      insertion:'肩甲骨烏口突起の内側縁と上面。',
      nerve:'主に内側胸筋神経（C8〜T1）。',
      action:'烏口突起を胸郭へ引き寄せ、肩甲骨の前傾・下制・外転に関わる。肩甲骨が固定されたときは肋骨を引き上げるのを助ける。',
      landmark:'肩の前方、鎖骨の外側寄りの下にある烏口突起と上位肋骨を結ぶ。大胸筋が上腕骨まで渡るのに対し、小胸筋は肩甲骨で終わる。',
      fascia:'大胸筋の深部で鎖骨胸筋筋膜に包まれる。筋のさらに深部には腕神経叢と腋窩動静脈が通る。',
      trigger:'肩前面の烏口突起付近は上腕二頭筋短頭や烏口腕筋の起始にも近い。圧痛が重なるため、肩が前に出た姿勢だけで小胸筋の短縮やトリガーポイントは判定できない。',
      care:'胸部に触れる前に範囲と目的を説明し同意を得る。烏口突起の奥へ指を入れない。突然の胸の圧迫感や呼吸困難は直ちに119番。',
      refs:[limb,coracoid,shoulderSpace,shoulderPain,danger]
    },
    {
      id:'subclavius', region:'shoulder', name:'鎖骨下筋', kana:'さこつかきん', en:'Subclavius', depth:'深層',
      origin:'第1肋骨と第1肋軟骨の移行部付近。',
      insertion:'鎖骨下面中央部の鎖骨下筋溝。',
      nerve:'鎖骨下筋神経（C5・C6）。',
      action:'鎖骨を第1肋骨の方向へ引き、肩甲帯の運動に伴う鎖骨と胸鎖関節の安定を助ける。',
      landmark:'鎖骨の中央部の真下にあり、短い線維が外上方に走る。表面から見える鎖骨上のくぼみと筋の場所を区別する。',
      fascia:'鎖骨胸筋筋膜が二葉に分かれ筋を包む。鎖骨と第1肋骨の間は、上肢に向かう神経や大きな血管の通路でもある。',
      trigger:'鎖骨下の圧痛は大胸筋鎖骨部や骨の表面にも生じ得る。腕に響くしびれを関連痛と決めて、筋の奥に圧痛点を探すのは危険。',
      care:'鎖骨の上下のくぼみへの深圧を避ける。外傷後の鎖骨の変形や、腕の急な腫れ・冷感には速やかな医療評価が必要。',
      refs:[subclavius,coracoid,shoulderSpace,shoulderPain,redShoulder]
    },
    {
      id:'deltoid', region:'shoulder', name:'三角筋', kana:'さんかくきん', en:'Deltoid', depth:'浅層',
      origin:'鎖骨外側1/3、肩峰、肩甲棘の下縁。',
      insertion:'上腕骨外側面の三角筋粗面。',
      nerve:'腋窩神経（C5・C6）。',
      action:'前部は肩関節の屈曲・水平内転・内旋、中部は主に外転、後部は伸展・水平外転・外旋に働く。挙上では回旋筋腱板と協調する。',
      landmark:'肩の丸みをつくる。鎖骨、肩峰、肩甲棘からそれぞれ始まる筋束が上腕中央の外側で合流する。腕を前、横、後ろへ動かすと主に働く部位が変わる。',
      fascia:'三角筋の深面と腱板の間には肩峰下・三角筋下滑液包が広がる。腋窩神経は上腕骨の外科頸を回り、筋の裏側に入る。',
      trigger:'慢性肩痛の研究では、三角筋前部に普段の痛みを再現しない潜在性圧痛点も多くみられた。肩外側の痛みは深部の腱板や滑液包が関わる場合もある。',
      care:'脱臼や転倒後に肩の外側の感覚が鈍い、腕を持ち上げられない場合は、筋への刺激を見合わせ速やかに受診する。',
      refs:[limb,cuff,shoulderSpace,shoulderPain,redShoulder]
    },
    {
      id:'supraspinatus', region:'shoulder', name:'棘上筋', kana:'きょくじょうきん', en:'Supraspinatus', depth:'深層',
      origin:'肩甲骨の棘上窩。',
      insertion:'上腕骨大結節の上面前方を中心とする領域。',
      nerve:'肩甲上神経（C5・C6）。',
      action:'肩関節の外転を開始時から助け、挙上中は上腕骨頭を関節窩へ引き寄せる。三角筋と協調して幅広い角度で働く。',
      landmark:'肩甲棘の上側のくぼみが筋腹の位置。肩先では腱が肩峰の下をくぐるため、首の付け根に近い筋腹と肩外側の腱は位置が異なる。',
      fascia:'回旋筋腱板の上方を構成する。上を肩峰下滑液包が覆い、大結節付近で後方の棘下筋腱と線維が重なる。',
      trigger:'肩甲棘の上の圧痛には、上を覆う僧帽筋も関わる。腕を横に上げたときに肩の外側が痛む場合、同じ場所の筋腹の圧痛とは分けて腱や滑液包も考える。',
      care:'夜間痛が睡眠を妨げる、挙上時に力が入らないなどの症状が続くときは整形外科へ。腱板断裂でも腕が上がる場合がある。',
      refs:[limb,cuff,footprint,shoulderSpace,tear]
    },
    {
      id:'infraspinatus', region:'shoulder', name:'棘下筋', kana:'きょくかきん', en:'Infraspinatus', depth:'中間層',
      origin:'肩甲骨の棘下窩。',
      insertion:'上腕骨大結節の中面と、上面に広がる領域。',
      nerve:'肩甲上神経（C5・C6）。',
      action:'肩関節を外旋し、上腕骨頭を後方から支える。肘を体側に保ち、前腕を外へ開く動きで小円筋と協調する。',
      landmark:'肩甲棘の直下から肩甲骨背面に広がる扇形の筋。外側へ向かうにつれ細くなり、三角筋後部の下に入る。',
      fascia:'棘下筋膜と肩甲骨に囲まれ、下外方で小円筋と筋膜に隔てられる。腱は棘上筋腱と重なり、回旋筋腱板の後上方を形成する。',
      trigger:'肩に症状のある133人を調べた研究では、棘下筋の刺激に伴い肩の後面のほか、前面や上腕の前後にも痛みが現れた。肩の前に痛みを感じても、筋腹は背面にある。',
      care:'棘下窩の左右差が目立ち外旋の力も落ちている場合、腱板や肩甲上神経の障害を考慮して整形外科での評価を優先する。',
      refs:[limb,cuff,footprint,infraPain,tear]
    },
    {
      id:'teres-minor', region:'shoulder', name:'小円筋', kana:'しょうえんきん', en:'Teres minor', depth:'中間層',
      origin:'肩甲骨外側縁の上方約2/3の背面。',
      insertion:'上腕骨大結節の下面。',
      nerve:'腋窩神経（C5・C6）。',
      action:'肩関節を外旋し、内転も補助する。回旋筋腱板の一部として後方から上腕骨頭を安定させる。',
      landmark:'肩甲骨の外側縁で棘下筋の下、大円筋の上に並ぶ細い筋。上腕三頭筋長頭が小円筋と大円筋の間を通る。',
      fascia:'棘下筋とは筋膜で隔てられ、肩後面の外側腋窩隙（四辺形間隙）の上縁をつくる。この隙間を腋窩神経と後上腕回旋動脈が通る。',
      trigger:'慢性の非外傷性肩痛がある72人の観察研究では34人の小円筋に活動性トリガーポイントが記録された。複数の筋に所見が重なることが多く、肩後面の痛みの原因を一つに絞る数値ではない。',
      care:'腋窩の後方から隙間に圧を入れない。腕にしびれが出たら中止し、感覚の低下が続く場合は速やかに受診する。',
      refs:[limb,shoulderSpace,footprint,shoulderPain,redShoulder]
    },
    {
      id:'subscapularis', region:'shoulder', name:'肩甲下筋', kana:'けんこうかきん', en:'Subscapularis', depth:'深層',
      origin:'肩甲骨の肋骨面にある肩甲下窩。',
      insertion:'上腕骨小結節を中心とする領域。',
      nerve:'上・下肩甲下神経（主にC5・C6）。',
      action:'肩関節を内旋し内転を助ける。回旋筋腱板の前面を構成し、後方の棘下筋・小円筋とともに骨頭を支える。',
      landmark:'「下」は肩甲骨の下角ではなく、肩甲骨の裏側、胸郭に向いた面を指す。背中から肩甲骨を隔てて筋腹を直接触れることはできない。',
      fascia:'前鋸筋と向き合う面は肩甲骨が滑る層の一部。肩の前面では腱が関節包に接し、上腕二頭筋長頭腱の近くを通る。',
      trigger:'内旋で感じる肩の奥の痛みは、大胸筋や広背筋など他の内旋筋でも変化する。腋窩から痛みが響いても、深い筋の圧痛点を確認できたとはいえない。',
      care:'腋窩には太い神経と血管がある。肩甲骨の裏へ手を差し込む操作は避ける。転倒後に腕を動かせない場合は早急に受診する。',
      refs:[limb,cuff,footprint,shoulderSpace,redShoulder]
    },
    {
      id:'teres-major', region:'shoulder', name:'大円筋', kana:'だいえんきん', en:'Teres major', depth:'中間層',
      origin:'肩甲骨下角の背面と外側縁下部。',
      insertion:'上腕骨小結節稜（結節間溝の内側唇）。',
      nerve:'下肩甲下神経（主にC5・C6）。',
      action:'挙げた上腕を引き下ろすときに広背筋とともに伸展・内転・内旋を行う。小円筋とは回旋の向きが逆で、回旋筋腱板には含まれない。',
      landmark:'肩甲骨下角と上腕骨の前内側を結び、広背筋と一緒に脇の後ろのひだ（後腋窩ひだ）をつくる。',
      fascia:'広背筋の腱は大円筋の前方へ回り込む。上腕骨への停止部近くでは両者の間に滑液包がある。',
      trigger:'慢性肩痛の集団では大円筋に潜在性のトリガーポイントが多く、触れたときだけ痛む例もあった。後腋窩ひだの圧痛と、普段の肩痛とが一致するかは別に考える。',
      care:'後腋窩ひだの奥を強くつままない。運動中の急な痛みの後に皮下出血や脱力がある場合は施術を見合わせ受診を勧める。',
      refs:[limb,cuff,lat,shoulderPain,redShoulder]
    },
    {
      id:'latissimus-dorsi', region:'back', name:'広背筋', kana:'こうはいきん', en:'Latissimus dorsi', depth:'浅層',
      origin:'主にT7〜T12の棘突起、胸腰筋膜を介して腰椎・仙骨、腸骨稜後部、下位3〜4本の肋骨。肩甲骨下角に付く例もある。',
      insertion:'上腕骨の結節間溝の底。',
      nerve:'胸背神経（C6〜C8）。',
      action:'上腕を後ろへ引き、体側へ寄せ、内側へ回す（伸展・内転・内旋）。手を固定すると体幹を腕の方へ引き上げるのを助ける。',
      landmark:'腰背部に広がる扇形の筋。下部の線維ほど斜め上へ走り、大円筋とともに後腋窩ひだをつくる。手を頭上から引き下ろす動きに関わる。',
      fascia:'広い腱膜が胸腰筋膜の後葉浅層に加わる。腕側では腱がねじれて大円筋の前へ回り、隣り合う別の場所に停止する。',
      trigger:'脇の後ろで痛むときには大円筋と、腰に近い場所では胸腰筋膜や脊柱起立筋と圧痛が重なり得る。腕を動かしたときと体幹を動かしたときの変化を分けて捉える。',
      care:'脇のくぼみに圧を向けない。物を強く引いた後に腫れや目立つ筋力低下が生じた場合は、筋腱損傷も考えて受診を優先する。',
      refs:[lat,anatomy,fascia,fascialPain,redShoulder]
    },
    {
      id:'serratus-posterior-superior', region:'back', name:'上後鋸筋', kana:'じょうこうきょきん', en:'Serratus posterior superior', depth:'中間層',
      origin:'項靱帯下部とC7〜T3付近の棘突起。',
      insertion:'第2〜5肋骨の上縁、肋骨角の外側付近。',
      nerve:'第2〜5肋間神経（T2〜T5）。',
      action:'線維の方向から上位肋骨を引き上げる作用が推定される。呼吸時の寄与には議論があり、胸郭の動きを感知する役割も提案されている。',
      landmark:'背骨から外下方へ薄く広がる。肩甲骨内側の僧帽筋と菱形筋より深く、肋骨に付く点が菱形筋との違い。',
      fascia:'胸腰筋膜の胸部を覆い、さらに奥には頸板状筋がある。肩甲骨上角付近では肩甲挙筋や小菱形筋の下に位置する。',
      trigger:'肩甲骨の奥の痛みに関わる筋として報告がある。複数の層を介して感じるため、肩甲骨内側の圧痛からこの薄い筋だけを識別するのは難しい。',
      care:'呼吸に伴う新しい胸背部痛は筋肉以外の原因もある。急な呼吸困難や突然の激痛には直ちに119番。',
      refs:[posterior,middle,posteriorRole,linked,danger]
    },
    {
      id:'serratus-posterior-inferior', region:'back', name:'下後鋸筋', kana:'かこうきょきん', en:'Serratus posterior inferior', depth:'中間層',
      origin:'T11〜L2付近の棘突起と胸腰筋膜。L3まで及ぶ記載もある。',
      insertion:'第9〜12肋骨の下縁、肋骨角の外側付近。',
      nerve:'第9〜11肋間神経と肋下神経（T9〜T12）。',
      action:'下位肋骨を下方へ引く向きに走る。強制呼気の補助や固有感覚への関与が提案されているが、呼吸で担う役割は未確定。',
      landmark:'腰から背中への移行部で、背骨から外上方へ向かう。上後鋸筋と線維の傾きが逆になる。',
      fascia:'広背筋の下で胸腰筋膜に腱膜を広げ、脊柱起立筋の表面を斜めに横切る。',
      trigger:'第12肋骨付近には腰方形筋や腸肋筋も付く。呼吸に合わせて動く場所に圧痛があっても、下後鋸筋だけの関連痛を示す所見としては扱えない。',
      care:'下位肋骨の縁に指をかけて押し込まない。突然の強い背部痛や腹痛、呼吸困難を伴うときは119番。',
      refs:[posterior,middle,posteriorRole,fascia,danger]
    },
    {
      id:'splenius-capitis', region:'back', name:'頭板状筋', kana:'とうばんじょうきん', en:'Splenius capitis', depth:'中間層',
      origin:'項靱帯下半とC7〜T3またはT4の棘突起。',
      insertion:'側頭骨の乳様突起と後頭骨の上項線外側部。',
      nerve:'頸神経後枝（主にC3・C4）。',
      action:'両側で頭頸部を伸展する。片側では顔を同じ側へ回し、頭を同じ側へ傾ける。',
      landmark:'首の後ろの正中寄りから耳の後ろへ向かう。頭を右に向ける動作では右の頭板状筋と左の胸鎖乳突筋が協調する。',
      fascia:'僧帽筋の深層で頭半棘筋を覆う。乳様突起には胸鎖乳突筋や頭最長筋も付着する。',
      trigger:'耳の後ろの圧痛は複数の筋の停止部と重なる。僧帽筋に実験的な痛みを起こすと頭板状筋の活動も変化し、その変化は頸椎の高さと左右で異なった。',
      care:'首の回旋を無理に広げず、耳の後ろを深く圧迫しない。突然の激しい頭痛や複視があれば直ちに119番。',
      refs:[anatomy,intrinsic,deep,neckPain,danger]
    },
    {
      id:'splenius-cervicis', region:'back', name:'頸板状筋', kana:'けいばんじょうきん', en:'Splenius cervicis', depth:'中間層',
      origin:'T3〜T6の棘突起。',
      insertion:'C1〜C3、時にC4の横突起。',
      nerve:'下位頸神経の後枝。',
      action:'両側で頸椎を伸展し、片側で同じ側への回旋と側屈を助ける。',
      landmark:'上位胸椎から外上方へ伸び、上位頸椎の横で終わる。頭板状筋と走る向きは似るが、頭蓋骨には届かない。',
      fascia:'下部は上後鋸筋に覆われ、上部は頭板状筋の深部に位置する。上位頸椎の停止部には肩甲挙筋の起始が近い。',
      trigger:'首から肩甲骨内側にかけての圧痛は、板状筋のほか肩甲挙筋や菱形筋の範囲にもまたがる。顔の向きと肩甲骨の位置のどちらで症状が変わるかを分けて観察する。',
      care:'頸椎の横突起を押し込まない。首を反らすと肩から手までしびれる場合は、頸椎や神経根の評価を優先する。',
      refs:[intrinsic,deep,posterior,anatomy,nerveRoot]
    },
    {
      id:'iliocostalis', region:'back', name:'腸肋筋', kana:'ちょうろくきん', en:'Iliocostalis', depth:'中間層',
      origin:'腰腸肋筋は腸骨稜後部・仙骨と共通腱、胸腸肋筋は下位肋骨、頸腸肋筋は上位肋骨。',
      insertion:'腰腸肋筋は下位肋骨の肋骨角と腰椎横突起、胸腸肋筋は第1〜6肋骨の肋骨角とC7横突起、頸腸肋筋は主にC4〜C6の横突起。',
      nerve:'各高さの脊髄神経後枝。',
      action:'脊柱起立筋の外側列。両側で脊柱を伸展し、片側で体幹や首を同じ側へ側屈させる。',
      landmark:'脊柱起立筋を内側から棘筋・最長筋・腸肋筋の順に見ると、肋骨の曲がり角に最も近い列。体幹を起こすときには隣の最長筋も働く。',
      fascia:'腰部では最長筋とともに胸腰筋膜に囲まれた区画に入る。肋骨角付近で下後鋸筋の線維と交差する。',
      trigger:'腰の外側の痛みには筋と筋膜の両方が関与し得る。実験的な刺激では胸腰筋膜からも広い範囲に痛みが生じたが、その分布で実際の腰痛の組織を断定することはできない。',
      care:'肋骨角の硬さを筋のしこりと取り違えない。転倒後や骨がもろい人に新しい局所痛があれば、圧迫を控えて受診を優先する。',
      refs:[anatomy,deep,fascia,fascialPain,redBack]
    },
    {
      id:'longissimus', region:'back', name:'最長筋', kana:'さいちょうきん', en:'Longissimus', depth:'中間層',
      origin:'胸最長筋は仙骨・腸骨・腰椎と共通腱、頸最長筋は上位胸椎横突起、頭最長筋は上位胸椎・下位頸椎の突起。',
      insertion:'胸部は肋骨と椎骨の横突起など、頸部はC2〜C6の横突起、頭部は乳様突起。',
      nerve:'各高さの脊髄神経後枝。',
      action:'両側で脊柱と頭頸部を伸展し、片側で同じ側へ側屈させる。頭最長筋は同側への頭部回旋も助ける。',
      landmark:'脊柱起立筋の中央列で、腸肋筋より内側、棘筋より外側を縦に走る。腰の背骨の横で目立つ隆起の一部を占める。',
      fascia:'腰部では腸肋筋とともに広い腱膜をもち、胸腰筋膜の内側に収まる。さらに正中寄りに多裂筋が並ぶ。',
      trigger:'少人数の実験では、L4付近の最長筋で生じた痛みは同じ高さの深層多裂筋に比べて上方・外側に感じられる傾向があった。両者の痛みの領域には重なりもある。',
      care:'背部から脚へ広がる痛みに進行する脱力が伴えば、神経の評価を急ぐ。感覚低下がある場所で痛みを目安に圧を強めない。',
      refs:[anatomy,deep,fascia,lumbarPain,redBack]
    },
    {
      id:'spinalis', region:'back', name:'棘筋', kana:'きょくきん', en:'Spinalis', depth:'中間層',
      origin:'胸棘筋は主にT11〜L2の棘突起、頸棘筋は項靱帯と下位頸椎・上位胸椎の棘突起。',
      insertion:'胸棘筋は上位〜中位胸椎の棘突起、頸棘筋はC2〜C4付近の棘突起。頭棘筋を区別する場合は後頭骨。',
      nerve:'対応する脊髄神経の後枝。',
      action:'脊柱起立筋の内側列。両側で胸椎や頸椎の伸展を助け、起きた姿勢を維持する。',
      landmark:'背中の正中で触れやすい硬い突起が棘突起。そのすぐ外側を縦に走る細い列が棘筋で、横突起から斜めに走る半棘筋と区別する。',
      fascia:'腱性の部分が多く、隣接する最長筋や深部の半棘筋と境界が不明瞭なことがある。頭棘筋は頭半棘筋と一体になる場合がある。',
      trigger:'背骨の正中に近い圧痛は、棘突起や棘上靱帯の圧痛と重なる。硬い隆起が椎骨ごとに規則的に並ぶ場合は、まず骨の形を考える。',
      care:'棘突起に直接力をかけない。軽い転倒後でも正中の骨に強い痛みがある場合は、施術を見合わせる。',
      refs:[anatomy,deep,intrinsic,palpation,redBack]
    },
    {
      id:'semispinalis-capitis', region:'back', name:'頭半棘筋', kana:'とうはんきょくきん', en:'Semispinalis capitis', depth:'深層',
      origin:'C4〜C7の関節突起とT1〜T6の横突起。',
      insertion:'後頭骨の上項線と下項線の間。',
      nerve:'上位頸神経の後枝（主にC2・C3）。',
      action:'両側で頭部を伸展し、片側では同側への側屈や反対側への回旋を助ける。',
      landmark:'頭板状筋の下で、後頭部の正中に近い位置まで上る。後頭骨に付く部分は後頭下筋群より浅い。',
      fascia:'頸半棘筋の表層を覆う。大後頭神経（C2後枝の内側枝）がこの筋を貫いて後頭部の皮膚へ向かう。',
      trigger:'後頭部の付け根から頭皮に響く痛みには、筋のほか大後頭神経が関わる可能性もある。電撃のような痛みや頭皮の感覚変化は通常の圧痛と分けて記録する。',
      care:'頭蓋底に向けて強く押し込まない。経験したことのない突然の激しい頭痛があれば、施術を始めず直ちに119番。',
      refs:[semiCap,deep,palpation,danger]
    },
    {
      id:'semispinalis-cervicis', region:'back', name:'頸半棘筋', kana:'けいはんきょくきん', en:'Semispinalis cervicis', depth:'深層',
      origin:'T1〜T6の横突起。',
      insertion:'C2〜C5の棘突起。',
      nerve:'対応する脊髄神経後枝の内側枝。',
      action:'両側で頸椎を伸展し、片側で反対側への回旋を助ける。頭の重みを支える頸部伸筋の一つ。',
      landmark:'胸椎上部から頸椎の正中へ斜めに上る。頭半棘筋と異なり、頭蓋骨には達しない。',
      fascia:'表面を頭半棘筋に覆われ、その奥で多裂筋と接する。複数の高さをまたぐ筋束が重なっている。',
      trigger:'健常者の僧帽筋に実験的な痛みを生じさせると、下位頸椎で多裂筋・頸半棘筋の活動が低下した。首の痛みを感じる部位と活動が変わる筋は一致しないことがある。',
      care:'深い筋の反応を得ようと頸椎を強く反らせない。腕の痛みやしびれが増す場合は楽な位置に戻し、神経症状の評価を優先する。',
      refs:[semiCer,neckPain,nerveRoot]
    },
    {
      id:'semispinalis-thoracis', region:'back', name:'胸半棘筋', kana:'きょうはんきょくきん', en:'Semispinalis thoracis', depth:'深層',
      origin:'主にT6〜T10の横突起。',
      insertion:'C6〜T4の棘突起。',
      nerve:'対応する脊髄神経後枝の内側枝。',
      action:'両側で胸椎や下位頸椎の伸展を助け、片側で反対側への回旋に関わる。',
      landmark:'肩甲骨の間の深部で、下外側から上内側へ数椎を越えて走る。棘筋より深く、多裂筋より長い筋束をもつ。',
      fascia:'横突棘筋群の浅い層を占め、細長い腱と筋腹が脊柱起立筋と多裂筋の間に重なる。',
      trigger:'上背部をひねった際の痛みには、胸椎をまたぐ筋だけでなく肋骨と椎骨の関節も関わる。肩甲骨の間にある圧痛点だけで胸半棘筋を選び出すのは難しい。',
      care:'ひねりを加えて痛みを再現し続けない。胸から背中に突然の激痛が走ったときは直ちに119番。',
      refs:[semiTho,intrinsic,palpation,danger]
    },
    {
      id:'multifidus', region:'back', name:'多裂筋', kana:'たれつきん', en:'Multifidus', depth:'深層',
      origin:'仙骨後面、上後腸骨棘周囲、腰椎乳頭突起、胸椎横突起、下位頸椎関節突起など。',
      insertion:'主に起始から2〜4椎上方の棘突起。',
      nerve:'各分節の脊髄神経後枝の内側枝。',
      action:'隣り合う椎骨の動きを調節し、脊柱を安定させる。両側で伸展、片側で反対側への回旋を助ける。',
      landmark:'腰部でよく発達し、棘突起の横の溝を埋める。正中寄りには短い深層線維が、表層にはより長い線維が重なる。',
      fascia:'胸腰筋膜がつくる傍脊柱筋の区画で最長筋の内側にある。仙骨上では広い腱膜や靱帯が近接する。',
      trigger:'腰部の実験で、深層多裂筋からの痛みは表層多裂筋や最長筋より深い位置に感じられた。ただし痛む範囲は重なり、深く感じる痛みが深層の損傷を意味するわけではない。',
      care:'腰痛とともに新たに尿が出にくい、股の間の感覚が鈍い、排便を制御できない場合は、馬尾の圧迫を疑い直ちに救急受診する。',
      refs:[intrinsic,deep,fascia,lumbarPain,redBack]
    },
    {
      id:'rotatores', region:'back', name:'回旋筋群', kana:'かいせんきんぐん', en:'Rotatores', depth:'深層',
      origin:'椎骨の横突起。特に胸椎で発達する。',
      insertion:'短回旋筋は1椎上、長回旋筋は2椎上の椎弓板から棘突起基部。',
      nerve:'対応する脊髄神経後枝の内側枝。',
      action:'椎骨間の安定に関わり、伸展と反対側への小さな回旋を補助する。分節の位置や動きの感知にも関与すると考えられている。',
      landmark:'横突棘筋群のうち最も短い筋束で、多裂筋のさらに下にある。肩の回旋筋腱板とは異なる背骨の筋群。',
      fascia:'横突起から内上方へ向かい、椎弓に沿って走る。表面との間に多裂筋や半棘筋、脊柱起立筋が重なる。',
      trigger:'一つの椎骨付近に圧痛を感じても、1〜2椎を結ぶ小さな筋束ごとに触り分けるのは難しい。体幹の回旋で生じる痛みには複数の筋と関節が関わる。',
      care:'背骨の際をピンポイントで強く押したり、胸椎に急なひねりを加えたりしない。怪我の後の局所痛は受診を優先する。',
      refs:[anatomy,deep,intrinsic,palpation,redBack]
    },
    {
      id:'interspinales', region:'back', name:'棘間筋', kana:'きょくかんきん', en:'Interspinales', depth:'深層',
      origin:'主に頸椎・腰椎の棘突起上縁。',
      insertion:'すぐ上の椎骨の棘突起下縁。',
      nerve:'対応する脊髄神経の後枝。',
      action:'隣り合う棘突起を近づけて脊柱の伸展を補助し、椎骨間を安定させる。',
      landmark:'背骨の突起と突起の間に左右一対で並ぶ短い筋。頸部と腰部で発達し、胸部では欠ける高さがある。',
      fascia:'正中の棘間靱帯に隣接し、その背側に棘上靱帯や項靱帯がある。棘筋が複数の椎骨をまたぐのに対し、棘間筋は一つの間隔だけを渡る。',
      trigger:'前かがみで棘突起の間が痛むときは、同じ空間を占める棘間靱帯も伸びる。正中の狭い範囲に圧痛があっても筋由来とは限らない。',
      care:'棘突起の隙間に指を押し込まない。外傷後に背骨の一点が強く痛むときは、骨や靱帯の評価を先に受ける。',
      refs:[anatomy,deep,intrinsic,palpation,redBack]
    },
    {
      id:'intertransversarii', region:'back', name:'横突間筋', kana:'おうとつかんきん', en:'Intertransversarii', depth:'深層',
      origin:'主に頸椎・腰椎の横突起。',
      insertion:'隣接する椎骨の横突起。頸部は前後、腰部は内外に分かれる。',
      nerve:'部位により脊髄神経の前枝または後枝。',
      action:'片側で同じ側への側屈を補助し、両側では隣り合う椎骨の位置を安定させる。',
      landmark:'背骨の正中から左右へ出る突起を、ほぼ縦に結ぶ小さな筋群。棘間筋より外側で、頸部と腰部に発達する。',
      fascia:'横突間靱帯や周囲の短い分節筋と隣り合う。腰部ではさらに外側に腰方形筋が位置する。',
      trigger:'腰を横に倒すときの深い痛みには腰方形筋や腸肋筋も関わり得る。体表の一点を手がかりに横突間筋の圧痛と決めたり、特定の椎間の異常を推定したりする根拠は乏しい。',
      care:'特に首の側方では神経や血管が近く、深部を探る圧迫は避ける。腕のしびれや筋力低下が続く場合は医療機関へ。',
      refs:[deep,intrinsic,palpation,nerveRoot]
    }
  )
  window.sources.push(...bibliography)
})()

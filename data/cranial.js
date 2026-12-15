// 頭頸部。関連痛は、研究で観察された対象と部位の範囲を各項目に明記する。
(() => {
  const sources = [];
  function source(publisher, title, url) {
    sources.push({ url, title, publisher });
    return url;
  }
  const anatomy = (title, path) => source('TeachMeAnatomy', title, 'https://teachmeanatomy.info/' + path + '/');
  const nhs = (title, path) => source('NHS', title, 'https://www.nhs.uk/' + path + '/');
  const uams = source('University of Arkansas for Medical Sciences', 'Muscles of the Head and Neck', 'https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/muscle-tables/muscles-of-the-head-and-neck/');
  const face = anatomy('The Muscles of Facial Expression', 'head/muscles/facial-expression');
  const scalp = anatomy('The Scalp', 'head/areas/scalp');
  const duct = anatomy('The Parotid Gland', 'head/organs/salivary-glands/parotid');
  const jaw = anatomy('The Muscles of Mastication', 'head/muscles/mastication');
  const investing = anatomy('Fascial Layers of the Neck', 'neck/misc/fascial-layers');
  const suprahyoid = anatomy('The Suprahyoid Muscles', 'neck/muscles/suprahyoid-muscles');
  const hyoid = source('三枝英人『耳鼻咽喉科展望』（2010）', '舌骨上筋群の解剖', 'https://www.jstage.jst.go.jp/article/orltokyo/53/4/53_4_246/_pdf');
  const infrahyoid = anatomy('The Infrahyoid Muscles', 'neck/muscles/infrahyoid');
  const scalenes = anatomy('The Scalene Muscles', 'neck/muscles/scalene');
  const deep = anatomy('Prevertebral Muscles of the Neck', 'neck/muscles/prevertebral');
  const suboccipital = anatomy('The Suboccipital Muscles', 'neck/muscles/suboccipital');
  const longus = source('Elsevier Complete Anatomy', 'Longus Colli Muscle', 'https://www.elsevier.com/resources/anatomy/muscular-system/muscles-of-neck/longus-colli-muscle/22341');
  const occipital = source('StatPearls · NCBI Bookshelf', 'Anatomy, Head and Neck, Occipital Nerves', 'https://www.ncbi.nlm.nih.gov/books/NBK542213/');
  const facialTable = source('StatPearls · NCBI Bookshelf', 'Facial Expression Muscles', 'https://www.ncbi.nlm.nih.gov/books/NBK603755/table/article-156219.table0/');
  const neckFascia = source('StatPearls · NCBI Bookshelf', 'Anatomy, Head and Neck, Deep Cervical Neck Fascia', 'https://www.ncbi.nlm.nih.gov/books/NBK541091/');
  const artery = source('StatPearls · NCBI Bookshelf', 'Vertebral Artery Dissection', 'https://www.ncbi.nlm.nih.gov/books/NBK441827/');
  const pterygoid = source('Antonopoulou ほか（2013）', 'Variations of the attachment of the superior head of human lateral pterygoid muscle', 'https://pubmed.ncbi.nlm.nih.gov/23265808/');
  const tmd = source('米国国立歯科・頭蓋顔面研究所（NIDCR）', 'TMD（顎関節症の症状と評価）', 'https://www.nidcr.nih.gov/health-info/tmd');
  const criteria = source('Schiffman・Ohrbach（2016）', 'Executive Summary of the Diagnostic Criteria for Temporomandibular Disorders (DC/TMD)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4884471/');
  const referral = source('PubMed Central', 'Clinical Handbook for Oral, Facial, and Head Pain', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10885681/');
  const headache = source('Fernández-de-las-Peñas ほか（2011）', '慢性緊張型頭痛のある小児における頭頸部・肩の筋からの関連痛', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3056016/');
  const headStudy = source('Alonso-Blanco ほか（2012）', '筋筋膜性の顎関節症または線維筋痛症のある女性における頭部への関連痛', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3484251/');
  const tendon = source('Sumi・Loureiro（2024）', 'Calcific tendinitis of the longus colli muscle', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11009706/');
  const dental = nhs('Dental abscess', 'conditions/dental-abscess');
  const eye = nhs('Eye pain', 'symptoms/eye-pain');
  const gca = nhs('Temporal arteritis', 'conditions/temporal-arteritis');
  const outlet = nhs('Thoracic outlet syndrome', 'conditions/thoracic-outlet-syndrome');
  const swallowing = nhs('Dysphagia (swallowing problems)', 'symptoms/swallowing-problems-dysphagia');
  const emergency = source('総務省消防庁', '救急車を上手に使いましょう', 'https://www.fdma.go.jp/publication/portal/items/portal002_japanese121.pdf');

  window.atlas.push(
    {
      id:'masseter', region:'head', name:'咬筋', kana:'こうきん', en:'Masseter', depth:'浅層',
      origin:'頬骨と頬骨弓の下縁・内側面',
      insertion:'下顎枝外側面から下顎角の咬筋粗面',
      nerve:'咬筋神経（三叉神経の下顎神経 V3）',
      action:'下顎を引き上げて口を閉じる。浅部の斜走線維は下顎の前方移動も助ける。',
      landmark:'頬骨弓と下顎角を結ぶ厚い四角形。上下の歯が軽く合うと、耳の前から頬の後半にかけて輪郭が浮かぶ。',
      fascia:'咬筋の表面を耳下腺管が横切り、前縁を回って頬筋を貫く。下顎角の内側には閉口に協力する内側翼突筋が付く。',
      trigger:'頬の筋腹に限局する痛みと、筋の範囲を越えて歯や顎関節付近に響く痛みを区別する。咀嚼で変化するか、いつもの痛みと一致するかが手がかり。',
      care:'耳の前や下顎縁の腫れをこりとみなさない。歯痛に発熱や腫れを伴う場合は速やかに歯科へ。息苦しさがあれば119番。',
      refs:[jaw,duct,criteria,referral,dental]
    },
    {
      id:'temporalis', region:'head', name:'側頭筋', kana:'そくとうきん', en:'Temporalis', depth:'浅層',
      origin:'側頭窩と側頭筋膜の深面',
      insertion:'下顎骨の筋突起と下顎枝前縁',
      nerve:'深側頭神経（三叉神経の下顎神経 V3）',
      action:'下顎を挙上する。ほぼ水平に走る後部線維は、前に出した下顎を後方へ引く。',
      landmark:'こめかみから耳の上へ扇状に広がる。前部は縦に、後部は前方へ向かい、頬骨弓の内側で一つの腱に集まる。',
      fascia:'側頭筋膜は筋腹を覆い、下端で頬骨弓に付く。浅側頭動脈はこの筋膜より浅い層を上行する。',
      trigger:'こめかみの痛みが咀嚼や食いしばりで変わる場合がある。上の歯に関連痛が出る例もあり、痛みの位置だけでは歯の病変と区別できない。',
      care:'新たな側頭部痛に、かみ続けると顎が痛む、頭皮が痛いなどの症状が重なる場合は巨細胞性動脈炎も考え、当日中に医療機関へ。突然の視覚異常は119番。',
      refs:[jaw,uams,criteria,referral,gca,emergency]
    },
    {
      id:'medial-pterygoid', region:'head', name:'内側翼突筋', kana:'ないそくよくとつきん', en:'Medial pterygoid', depth:'深層',
      origin:'主に蝶形骨翼状突起外側板の内側面。口蓋骨錐体突起と上顎結節にも付く。',
      insertion:'下顎角内面の翼突筋粗面と下顎枝内側面',
      nerve:'内側翼突筋神経（三叉神経の下顎神経 V3）',
      action:'下顎を挙上し、前方へ送る。片側が働くとオトガイが反対側に動き、すりつぶす運動に加わる。',
      landmark:'下顎角を挟んで外側に咬筋、内側に内側翼突筋が位置する。体表からは下顎骨に遮られる。',
      fascia:'下顎角で咬筋とともに下顎骨を吊るように支える。内側には咽頭壁があり、付近を下歯槽神経と舌神経が通る。',
      trigger:'かんだ時の顎の奥の痛みは複数の閉口筋や顎関節で共通する。下顎角の内側に圧痛があっても、この筋だけに由来するとは限らない。',
      care:'下顎の下から指を押し込んだり、口内で圧痛点を探したりしない。発熱と開口困難が重なる場合は感染を疑い速やかに受診する。',
      refs:[uams,jaw,criteria,dental]
    },
    {
      id:'lateral-pterygoid', region:'head', name:'外側翼突筋', kana:'がいそくよくとつきん', en:'Lateral pterygoid', depth:'深層',
      origin:'上頭は蝶形骨大翼の側頭下面、下頭は翼状突起外側板の外側面',
      insertion:'主に下顎頸の翼突筋窩。上頭の一部は顎関節包や関節円板にも付き、付着様式には個人差がある。',
      nerve:'外側翼突筋神経（三叉神経の下顎神経 V3）',
      action:'主に下頭が下顎頭を前へ引き、開口と下顎の前突を助ける。片側の作用で下顎が反対側へ移る。',
      landmark:'頬骨弓の奥の側頭下窩で、下顎頭の前方からほぼ水平に走る。耳の前で動きを感じるのは顎関節の部分。',
      fascia:'上頭と関節円板・関節包のつながりは一定しない。円板の位置をこの筋一つの緊張だけで説明することはできない。',
      trigger:'耳前部の痛みは関節痛や咬筋の関連痛とも重なる。外側翼突筋付近の触診は再現性に限界があり、顎関節症の標準的な筋痛評価の必須項目には含まれない。',
      care:'痛みのない関節音だけを治療の目標にしない。顎が引っかかって動かない場合は無理に動かさず、歯科口腔外科へ。',
      refs:[jaw,pterygoid,criteria,tmd]
    },
    {
      id:'occipitofrontalis', region:'head', name:'後頭前頭筋', kana:'こうとうぜんとうきん', en:'Occipitofrontalis', depth:'浅層',
      origin:'前頭腹（前頭筋）は帽状腱膜、後頭腹（後頭筋）は後頭骨の上項線外側部など',
      insertion:'前頭腹は眉と眉間の皮膚、後頭腹は帽状腱膜',
      nerve:'顔面神経（VII）。前頭腹は側頭枝、後頭腹は後耳介神経',
      action:'前頭腹は眉を上げて額に横じわを作り、後頭腹は頭皮を後ろへ引く。',
      landmark:'眉から額と、後頭部の上項線付近に筋腹がある。頭頂部で二つの筋腹をつないでいるのは幅広い腱膜。',
      fascia:'頭皮では皮膚・密な結合組織・帽状腱膜が一緒に動く。その下の疎性結合組織が、骨膜に対する滑りを許す。',
      trigger:'頭頂部の圧痛は、前頭腹や後頭腹の筋腹とは位置が異なる。頭皮の動きにくさだけで帽状腱膜の癒着や頭痛の原因を判定することはできない。',
      care:'皮膚の傷や腫れを確認する。新しい頭皮痛が咀嚼中の顎痛や頭痛と重なる場合は当日中に医療機関へ。突然の激しい頭痛は119番。',
      refs:[uams,scalp,gca,emergency]
    },
    {
      id:'orbicularis-oculi', region:'head', name:'眼輪筋', kana:'がんりんきん', en:'Orbicularis oculi', depth:'浅層',
      origin:'眼窩内側縁、内側眼瞼靱帯、涙骨など',
      insertion:'外側眼瞼縫線や眼窩周囲の皮膚・軟部組織',
      nerve:'顔面神経（VII）の側頭枝・頬骨枝',
      action:'眼瞼部はまばたきや軽い閉眼、眼窩部は強い閉眼に働く。涙部は涙の排出を助ける。',
      landmark:'眼窩縁を囲む広い輪と、まぶたの中の薄い線維に分けて捉える。眼球を動かす外眼筋とは支配神経も役割も異なる。',
      fascia:'まぶたでは瞼板や眼窩隔膜より浅い層を走る。眉の付近で前頭腹や皺眉筋の線維と重なる。',
      trigger:'眼の奥に感じる痛みと、まぶたの局所痛を分ける。後頭下部から眼の奥への関連痛の報告もあるが、眼疾患を除外する根拠にはならない。',
      care:'眼球やまぶたを圧迫しない。強い眼痛や視力の変化は緊急の眼科評価が必要。急に見えなくなった場合は119番。',
      refs:[uams,face,headache,eye,emergency]
    },
    {
      id:'corrugator-supercilii', region:'head', name:'皺眉筋', kana:'しゅうびきん', en:'Corrugator supercilii', depth:'中間層',
      origin:'前頭骨の眉弓内側部',
      insertion:'眉の中央付近の皮膚',
      nerve:'顔面神経（VII）の側頭枝',
      action:'眉を内下方へ寄せ、眉間に縦じわを作る。',
      landmark:'眉頭の深部から外上方に短く走る。眉を上げる後頭前頭筋や鼻根に横じわを作る鼻根筋と動きを比べる。',
      fascia:'内側では眼輪筋の深部にあり、外側へ向かうにつれて皮膚につながる。額へ向かう感覚神経が近い。',
      trigger:'眉間に縦じわが出るのは正常な収縮でも起こる。眉上の一点の痛みには、感覚神経の走行や頭痛に伴う過敏さも関係し得る。',
      care:'眼窩の縁に指を掛けて押さない。眼痛と見え方の変化を伴う場合は施術を中止し、速やかに眼科へ。',
      refs:[face,scalp,eye]
    },
    {
      id:'buccinator', region:'head', name:'頬筋', kana:'きょうきん', en:'Buccinator', depth:'深層',
      origin:'上下顎骨の臼歯部付近と翼突下顎縫線',
      insertion:'口角と上下口唇の外側部。口輪筋の線維に合流する。',
      nerve:'顔面神経（VII）の頬筋枝。頬の感覚に関わる下顎神経の頬神経と区別する。',
      action:'頬を歯列に近づけ、咀嚼中に食べ物が歯と頬の間にたまるのを防ぐ。息を吹く時にも働く。',
      landmark:'咬筋の前方、口腔粘膜のすぐ外側にある薄い筋。下顎を持ち上げる力と、頬を内側に保つ力は別の働き。',
      fascia:'後方は翼突下顎縫線を介して上咽頭収縮筋と隣接する。耳下腺管が頬筋を貫き、上顎第2大臼歯の向かいに開口する。',
      trigger:'頬の内側の痛みでは、粘膜の傷や歯、耳下腺管の位置も考える。咀嚼で痛む場合にも、咬筋と頬筋のどちらに由来するかは決まらない。',
      care:'口内への手技は避ける。歯や歯ぐきの痛みに頬の腫れが重なる場合は、速やかに歯科へ。',
      refs:[uams,face,facialTable,duct,dental]
    },
    {
      id:'orbicularis-oris', region:'head', name:'口輪筋', kana:'こうりんきん', en:'Orbicularis oris', depth:'浅層',
      origin:'口角周囲の線維性組織、隣接する表情筋など',
      insertion:'上下口唇の皮膚と粘膜側の組織',
      nerve:'顔面神経（VII）の頬筋枝・下顎縁枝',
      action:'上下の唇を閉じ、すぼめて前に出す。発音や飲水時の口唇閉鎖に関わる。',
      landmark:'唇をすぼめると口裂の周囲が狭まる。歯を合わせなくても閉じられることが、閉口筋との機能上の違い。',
      fascia:'口角では頬筋をはじめ複数の表情筋の線維が集まり交差する。単一の輪を描く線維だけで構成されてはいない。',
      trigger:'口角の小さな硬さには、表情筋が集まる正常な構造も含まれる。口唇の痛みやしびれをそのまま筋の圧痛点と結びつけない。',
      care:'口唇の傷や水疱には触れない。急な口のゆがみ、ろれつの回りにくさがあれば、いずれか一つでも119番。',
      refs:[uams,face,facialTable,emergency]
    },
    {
      id:'zygomaticus-major', region:'head', name:'大頬骨筋', kana:'だいきょうこつきん', en:'Zygomaticus major', depth:'浅層',
      origin:'頬骨の外側面',
      insertion:'口角の皮膚と周囲の筋線維が集まる部分（モダイオラス）',
      nerve:'顔面神経（VII）の頬骨枝・頬筋枝',
      action:'笑う時に口角を斜め上、外側へ引く。',
      landmark:'口角から頬骨外側へ斜めに連なる。口角が上がる動きと、隣の小頬骨筋が上唇を上げる動きを見分ける。',
      fascia:'頬の浅い層を横切り、口角で口輪筋や頬筋と交わる。皮膚の引き込み方には周囲の結合組織も影響する。',
      trigger:'笑った時に頬にできるくぼみや左右差だけでは圧痛点を示さない。笑う動作とかむ動作で、どこに不快感があるかを分けて捉える。',
      care:'突然、笑うと片側の口角が下がるようになった場合は、脳卒中の可能性があるため直ちに119番。',
      refs:[uams,face,facialTable,emergency]
    },
    {
      id:'zygomaticus-minor', region:'head', name:'小頬骨筋', kana:'しょうきょうこつきん', en:'Zygomaticus minor', depth:'浅層',
      origin:'頬骨の前外側面で大頬骨筋の起始より内側',
      insertion:'上唇外側の皮膚・筋組織',
      nerve:'顔面神経（VII）の頬筋枝など',
      action:'上唇の外側を上げ、上の歯を見せる表情に関わる。',
      landmark:'大頬骨筋の内側を走り、口角よりも上唇に向かう。上唇挙筋がさらに内側で同じ動作を助ける。',
      fascia:'上唇の浅い組織に線維が広がる。鼻唇溝の形は複数の表情筋、皮膚、皮下組織の重なりで変わる。',
      trigger:'鼻唇溝の深さからこの筋の短縮や圧痛の有無を判定することはできない。頬骨下の痛みには上顎の歯の症状も重なる。',
      care:'上の歯が痛み、頬が腫れてきた場合には圧迫を避け、速やかに歯科へ。眼の周囲まで腫れた場合は救急受診が必要。',
      refs:[uams,face,facialTable,dental]
    },
    {
      id:'sternocleidomastoid', region:'neck', name:'胸鎖乳突筋', kana:'きょうさにゅうとつきん', en:'Sternocleidomastoid', depth:'浅層',
      origin:'胸骨頭は胸骨柄の前面、鎖骨頭は鎖骨の内側約3分の1',
      insertion:'側頭骨の乳様突起と後頭骨の上項線外側半',
      nerve:'運動は副神経（XI）、主に固有感覚は頸神経 C2・C3',
      action:'片側で同側への側屈と反対側への回旋。両側で頸部を屈曲し、上位頸椎では頭部の伸展にも働く。',
      landmark:'耳の後ろから胸骨・鎖骨へ下る帯状の筋。右を向く動作では左の胸鎖乳突筋の輪郭が目立つ。前頸三角と後頸三角の境界になる。',
      fascia:'深頸筋膜の浅葉が二つに分かれて筋を包む。深部には頸動脈、内頸静脈、迷走神経を収める頸動脈鞘がある。',
      trigger:'慢性緊張型頭痛のある小児を対象とした研究では、側頭部への関連痛が観察された。こめかみは複数の筋からの関連痛が重なる領域で、由来を絞るには不十分。',
      care:'前縁の奥や脈を感じるところを押さない。急な頸部痛・頭痛とともに物が二重に見える、ろれつが回らないなどの症状が出たら119番。',
      refs:[uams,investing,headache,headStudy,emergency]
    },
    {
      id:'platysma', region:'neck', name:'広頸筋', kana:'こうけいきん', en:'Platysma', depth:'浅層',
      origin:'大胸筋や三角筋を覆う筋膜付近の皮下組織',
      insertion:'下顎骨下縁、下顔面と口角付近の皮膚・表情筋',
      nerve:'顔面神経（VII）の頸枝',
      action:'頸の皮膚を張り、口角や下唇を引き下げる。下顎の下制も助ける。',
      landmark:'鎖骨を越えて下顎まで広がるごく薄い表情筋。口角を下げた時、前頸部の皮膚に縦のすじが現れることがある。',
      fascia:'広頸筋は皮下の浅頸筋膜に含まれる。深頸筋膜の浅葉に包まれる胸鎖乳突筋より、さらに浅い位置にある。',
      trigger:'首の表面に浮く縦のすじは収縮に伴うことがある。皮膚と一緒に動く薄い層と、奥に残る腫れやしこりを混同しない。',
      care:'前頸部をつまみ上げたり、しこりを揉んだりしない。首の腫れとともに息がしにくくなった場合は119番。',
      refs:[uams,facialTable,investing,emergency]
    },
    {
      id:'anterior-scalene', region:'neck', name:'前斜角筋', kana:'ぜんしゃかくきん', en:'Anterior scalene', depth:'深層',
      origin:'C3〜C6の横突起前結節',
      insertion:'第1肋骨の斜角筋結節',
      nerve:'頸神経前枝（主にC5・C6）',
      action:'頸部を同側へ倒し、両側では屈曲を助ける。頸部が固定されると第1肋骨を引き上げて吸気を助ける。',
      landmark:'胸鎖乳突筋の奥で第1肋骨へ下る。鎖骨下静脈は筋の前、鎖骨下動脈は筋の後ろを通る。',
      fascia:'椎前筋膜に覆われた前面を横隔神経が下行する。中斜角筋との隙間には腕神経叢と鎖骨下動脈が通る。',
      trigger:'首から腕へ響く感覚は筋の関連痛と神経の刺激で似ることがある。指のしびれや握力の低下、手の色や温度の変化は別に記録する。',
      care:'鎖骨上窩や前頸部で響きを出そうと押し込まない。片腕に痛みと腫れ・熱感がある時は早急な受診が必要。突然の呼吸困難は119番。',
      refs:[scalenes,neckFascia,outlet,emergency]
    },
    {
      id:'middle-scalene', region:'neck', name:'中斜角筋', kana:'ちゅうしゃかくきん', en:'Middle scalene', depth:'深層',
      origin:'C2〜C7の横突起後結節',
      insertion:'第1肋骨上面の鎖骨下動脈溝より後方',
      nerve:'頸神経前枝（C3〜C8）',
      action:'片側で頸部を同側に側屈する。頸部固定時は第1肋骨を挙上する。',
      landmark:'前斜角筋と同じ第1肋骨に付くが、付着部は鎖骨下動脈を挟んで後方にある。頸部の後頸三角の底を作る筋の一つ。',
      fascia:'椎前筋膜の下にあり、肩甲背神経や長胸神経の一部が筋を貫くことがある。前方には腕神経叢が接する。',
      trigger:'腕を上げると手がしびれる、重くなる場合には神経や血管の通り道にも注目する。頸部の圧痛と同時に出ても、筋の関連痛と即断できない。',
      care:'腕へ電気が走る感覚があれば直ちに接触をやめる。持続するしびれや手の冷感は医療機関へ。突然片腕に力が入らなくなった時は119番。',
      refs:[uams,scalenes,neckFascia,outlet,emergency]
    },
    {
      id:'posterior-scalene', region:'neck', name:'後斜角筋', kana:'こうしゃかくきん', en:'Posterior scalene', depth:'深層',
      origin:'C5〜C7の横突起後結節',
      insertion:'第2肋骨外側面',
      nerve:'下位頸神経前枝（主にC6〜C8）',
      action:'頸部を同側に側屈する。頸部固定時には第2肋骨を引き上げる。',
      landmark:'中斜角筋より後方を下行する。主要な斜角筋3筋のうち、後斜角筋だけが第2肋骨まで達する。',
      fascia:'椎前筋膜に覆われ、上方では中斜角筋や肩甲挙筋に近い。肋骨に付く斜角筋と肩甲骨に付く肩甲挙筋で力の伝わる先が異なる。',
      trigger:'頸の付け根の張りでは、肩甲帯の動き、首を傾ける動き、呼吸に伴う変化を別々に捉える。呼吸に伴う痛みをこの筋のトリガーポイントと決めつけない。',
      care:'肋骨を狙って鎖骨の上から深く圧迫しない。突然の強い胸痛や息切れがあれば直ちに119番。',
      refs:[uams,scalenes,neckFascia,emergency]
    },
    {
      id:'longus-colli', region:'neck', name:'頸長筋', kana:'けいちょうきん', en:'Longus colli', depth:'深層',
      origin:'上斜部はC3〜C5横突起前結節、垂直部はC5〜T3椎体、下斜部はT1〜T3椎体',
      insertion:'上斜部は環椎前結節、垂直部はC2〜C4椎体、下斜部はC5・C6横突起前結節',
      nerve:'頸神経前枝（主にC2〜C6）',
      action:'頸椎を屈曲し、椎骨の間の動きを制御する。頭蓋骨には直接付かない。',
      landmark:'頸椎から上位胸椎の前面に沿う、上下に細長い深層筋。上斜部と下斜部は線維の傾きが逆になる。',
      fascia:'椎前筋膜の深部に位置し、その前方に咽頭・食道がある。皮膚の上から一点を押して筋腹を同定できる位置にはない。',
      trigger:'急な頸部痛に強い動かしにくさと嚥下痛が重なる場合、頸長筋の石灰沈着性腱炎でも起こり得る。圧痛だけでは感染症などと区別できない。',
      care:'前頸部から深部に触れようとしない。急な頸部痛に飲み込む時の痛みが重なる場合は施術を見合わせ、速やかに医療機関へ。',
      refs:[deep,longus,neckFascia,tendon]
    },
    {
      id:'longus-capitis', region:'neck', name:'頭長筋', kana:'とうちょうきん', en:'Longus capitis', depth:'深層',
      origin:'C3〜C6の横突起前結節',
      insertion:'後頭骨底部の下面',
      nerve:'上位頸神経前枝（主にC1〜C3）',
      action:'環椎後頭関節で頭部を前に傾ける。小さくうなずく動きと上位頸椎の安定に関わる。',
      landmark:'頸長筋の上部の外側を通り、頭蓋底まで届く。前斜角筋と起始が近いが、頭長筋は頭側へ向かう。',
      fascia:'椎前筋膜の下で咽頭の後方にある。頭蓋底付近では前頭直筋と重なり、皮膚から各筋の境をたどることは難しい。',
      trigger:'うなずきで首の奥がつらい場合も、同じ動きで複数の筋や関節に負荷が加わる。見える胸鎖乳突筋の緊張から頭長筋の痛みを推定するには限界がある。',
      care:'咽頭を押して筋の硬さを確かめない。新たに食べ物がつかえる、むせるなどの変化があれば早めに医療機関へ。',
      refs:[deep,neckFascia,swallowing]
    },
    {
      id:'rectus-capitis-anterior', region:'neck', name:'前頭直筋', kana:'ぜんとうちょくきん', en:'Rectus capitis anterior', depth:'深層',
      origin:'環椎（C1）の外側塊前面と横突起の根元',
      insertion:'後頭骨底部の下面、後頭顆の前方',
      nerve:'上位頸神経前枝（C1・C2）',
      action:'環椎に対して頭部を屈曲させ、環椎後頭関節の安定を助ける。',
      landmark:'頭長筋の深部で、環椎と後頭骨の間だけを結ぶ。額の表情を作る前頭筋とは場所も神経支配も異なる。',
      fascia:'頭蓋底の椎前筋群に属し、環椎後頭関節の前面に接する。前方には頭長筋や椎前筋膜が重なる。',
      trigger:'頭蓋底の奥の痛みを訴えても、体表の圧痛からこの短い筋と関節包を分けることはできない。動きのどの範囲で症状が出るかが参考になる。',
      care:'前頸部や口腔から圧を加えない。外傷後の強い頸部痛では首を動かして確かめず、救急評価を優先する。',
      refs:[uams,deep,artery]
    },
    {
      id:'rectus-capitis-lateralis', region:'neck', name:'外側頭直筋', kana:'がいそくとうちょくきん', en:'Rectus capitis lateralis', depth:'深層',
      origin:'環椎（C1）横突起上面',
      insertion:'後頭骨の頸静脈突起',
      nerve:'上位頸神経前枝（C1・C2）',
      action:'頭部を同側に傾け、環椎後頭関節を安定させる。',
      landmark:'環椎の横突起から頭蓋底へほぼ垂直に伸びる。前頭直筋より外側で、上頭斜筋と起始が近い。',
      fascia:'椎前筋群の外側端にあり、頸静脈孔に近い。耳の後ろで目印になる乳様突起より深部に位置する。',
      trigger:'耳の後ろの圧痛には、乳様突起に付く複数の筋や表在の感覚神経も関わる。表面の痛点とこの筋の位置を一対一で対応させない。',
      care:'耳の下から頭蓋底へ向けて押し込まない。急に物が二重に見える、まっすぐ立てないなどの症状があれば119番。',
      refs:[deep,occipital,artery,emergency]
    },
    {
      id:'rectus-capitis-posterior-major', region:'neck', name:'大後頭直筋', kana:'だいこうとうちょくきん', en:'Rectus capitis posterior major', depth:'深層',
      origin:'軸椎（C2）棘突起',
      insertion:'後頭骨の下項線外側部とその下方',
      nerve:'後頭下神経（C1後枝）',
      action:'頭部を伸展し、片側では頭部を同側へ回す。',
      landmark:'後頭下筋群のうち、軸椎から後頭骨へ直接渡る筋。小後頭直筋より外側に位置し、後頭下三角の上内側の辺となる。',
      fascia:'頭半棘筋の深部にある。後頭下三角の底は環椎後弓と後環椎後頭膜で、三角内には椎骨動脈や後頭下神経が通る。',
      trigger:'慢性緊張型頭痛のある小児の研究で、後頭下部から額や眼の奥に響く例が報告された。観察単位は後頭下筋群で、大後頭直筋を単独で調べた結果ではない。',
      care:'後頭骨の下を深く押し込まない。突然の激しい後頭部痛、物が二重に見える、立てないほどのふらつきは直ちに119番。',
      refs:[suboccipital,headache,headStudy,artery,emergency]
    },
    {
      id:'rectus-capitis-posterior-minor', region:'neck', name:'小後頭直筋', kana:'しょうこうとうちょくきん', en:'Rectus capitis posterior minor', depth:'深層',
      origin:'環椎（C1）後結節',
      insertion:'後頭骨の下項線内側部とその下方',
      nerve:'後頭下神経（C1後枝）',
      action:'環椎後頭関節で頭部を伸展する。',
      landmark:'後頭下筋群のうち最も正中に近い。大後頭直筋の内側に並び、後頭下三角の辺には含まれない。',
      fascia:'後頭骨と環椎の間で、筋と脊髄硬膜を結ぶ結合組織（筋硬膜橋）が報告されている。',
      trigger:'筋硬膜橋の存在だけで頭痛の機序は決まらない。後頭下部の圧痛と頭に響く感覚は、周囲の筋や関節、神経の関与を分けて考える。',
      care:'硬膜への作用を期待してうなじを強く押さない。軽い接触でも後頭部に電撃のような痛みが走る場合は中止して医療機関へ。',
      refs:[suboccipital,headStudy,occipital]
    },
    {
      id:'obliquus-capitis-superior', region:'neck', name:'上頭斜筋', kana:'じょうとうしゃきん', en:'Obliquus capitis superior', depth:'深層',
      origin:'環椎（C1）横突起',
      insertion:'後頭骨の上項線と下項線の間の外側部',
      nerve:'後頭下神経（C1後枝）',
      action:'頭部を伸展させ、同側への側屈を助ける。',
      landmark:'環椎の外側から後頭骨へ、上内側に向かって走る。後頭下三角の上外側を縁取る。',
      fascia:'頭半棘筋の深部で、大後頭直筋との間に後頭下三角を作る。椎骨動脈が環椎の後弓を回り込む領域に近い。',
      trigger:'耳の後ろから後頭部外側で感じる痛みは、小後頭神経の感覚領域とも重なる。頭を横に傾けた時の痛みだけで上頭斜筋に由来すると判断できない。',
      care:'後頭部外側への深圧や強い回旋を避ける。外傷後の新しい強い片側の頸部痛・後頭部痛は速やかな救急評価が必要。',
      refs:[suboccipital,occipital,artery]
    },
    {
      id:'obliquus-capitis-inferior', region:'neck', name:'下頭斜筋', kana:'かとうしゃきん', en:'Obliquus capitis inferior', depth:'深層',
      origin:'軸椎（C2）棘突起',
      insertion:'環椎（C1）横突起',
      nerve:'後頭下神経（C1後枝）',
      action:'環軸関節で環椎を同側へ回し、頭部の回旋を助ける。',
      landmark:'後頭下筋群の中で唯一、頭蓋骨に付着しない。軸椎から外上方に向かい、後頭下三角の下辺を作る。',
      fascia:'大後頭神経（C2後枝由来）が筋の下縁を回り、頭半棘筋との間を上行する。筋を動かす後頭下神経とは異なる。',
      trigger:'うなじから頭頂へ瞬間的に走る鋭い痛みや、髪に触れただけで痛む感覚では、大後頭神経の分布も重要。圧迫で強く響くことを施術効果の指標にしない。',
      care:'神経の走行に沿って痛みを再現させない。頭を強くひねらず、急な激しい頭痛や神経症状があれば119番。',
      refs:[suboccipital,occipital,artery,emergency]
    },
    {
      id:'digastric', region:'neck', name:'顎二腹筋', kana:'がくにふくきん', en:'Digastric', depth:'中間層',
      origin:'前腹は下顎骨の二腹筋窩、後腹は側頭骨の乳突切痕',
      insertion:'前腹と後腹が中間腱で合流し、線維性の輪を介して舌骨につながる。',
      nerve:'前腹は顎舌骨筋神経（V3由来）、後腹は顔面神経（VII）',
      action:'下顎が固定されると舌骨を引き上げる。舌骨が固定されると下顎を引き下げ、開口を助ける。',
      landmark:'下顎の先と耳の後ろから別々に走り、舌骨の近くで向きを変える。両側の前腹がオトガイ下三角の左右の境界になる。',
      fascia:'中間腱は舌骨のそばで線維性の輪に支えられる。付近で茎突舌骨筋が二つに分かれ、中間腱を挟むことが多い。',
      trigger:'開口時に顎の下が痛む時は、舌骨上筋群の収縮と閉口筋の伸張、顎関節の動きが同時に起こる。特に後腹は周囲から分けて評価しにくい。',
      care:'顎下のしこりを筋腹とみなして押さない。腫れに開口困難や発熱が重なる場合は速やかに受診し、呼吸が苦しい場合は119番。',
      refs:[hyoid,suprahyoid,uams,criteria,dental]
    },
    {
      id:'mylohyoid', region:'neck', name:'顎舌骨筋', kana:'がくぜっこつきん', en:'Mylohyoid', depth:'中間層',
      origin:'下顎骨内面の顎舌骨筋線',
      insertion:'左右の筋が合わさる正中の顎舌骨筋縫線と舌骨体',
      nerve:'下歯槽神経から分かれる顎舌骨筋神経（V3由来）',
      action:'嚥下の際に口腔底と舌骨を持ち上げる。舌骨が安定すると開口を助ける。',
      landmark:'下顎骨の左右を膜のように結び、口腔底の土台を作る。顎の下から見ると顎二腹筋前腹の奥、オトガイ舌骨筋の手前。',
      fascia:'左右の筋線維の多くが正中の線維性縫線で合流する。後方の線維は舌骨に直接付く。縫線は正常な構造。',
      trigger:'飲み込む時の口腔底の張りは舌骨上筋群の一連の収縮でも起こる。正中の線状の硬さを異常な筋束と解釈しない。',
      care:'口腔底が急に腫れ、唾液が飲み込めない、息がしづらいなどの変化があれば、口内に触れず119番。',
      refs:[hyoid,suprahyoid,uams,dental]
    },
    {
      id:'geniohyoid', region:'neck', name:'オトガイ舌骨筋', kana:'おとがいぜっこつきん', en:'Geniohyoid', depth:'深層',
      origin:'下顎骨内面の下オトガイ棘',
      insertion:'舌骨体の前面',
      nerve:'舌下神経（XII）に伴走する第1頸神経（C1）前枝の線維',
      action:'舌骨を前上方へ引く。舌骨固定時には下顎を引き下げる。',
      landmark:'左右一対で正中のすぐ脇を前後に走る。顎舌骨筋より上、オトガイ舌筋より下に位置する。',
      fascia:'左右に広く張る顎舌骨筋に支えられ、前後に短縮することで舌骨を前方へ動かす。両者は異なる方向の力を出す。',
      trigger:'顎の下を外から触れた感覚には、皮膚や顎二腹筋、顎舌骨筋の状態も反映される。この深層筋一つの圧痛点として位置を決めることは難しい。',
      care:'顎の下から口腔底を突き上げない。食事中に繰り返しむせる、食後に声が濁る場合は嚥下機能の評価を受ける。',
      refs:[hyoid,suprahyoid,uams,swallowing]
    },
    {
      id:'stylohyoid', region:'neck', name:'茎突舌骨筋', kana:'けいとつぜっこつきん', en:'Stylohyoid', depth:'深層',
      origin:'側頭骨の茎状突起',
      insertion:'舌骨体の大角に近い部分',
      nerve:'顔面神経（VII）の茎突舌骨筋枝',
      action:'嚥下時に舌骨を後上方へ引く。前上方へ引くオトガイ舌骨筋と力の方向が異なる。',
      landmark:'耳の奥の頭蓋底から舌骨へ下り、顎二腹筋後腹と並ぶ。舌骨上筋群の中でも下顎骨に付着しない点が特徴。',
      fascia:'深頸筋膜の浅葉に包まれる。停止に近づくと筋または腱が分岐し、顎二腹筋の中間腱を通すことが多い。',
      trigger:'耳の下から喉の奥の痛みでは、嚥下・発声・開口のどの場面で生じるかを分ける。耳の下の体表痛は、この細い筋の収縮を直接示さない。',
      care:'耳下部や下顎角の奥に圧を加えない。のどの痛みや飲み込みづらさが続く場合は耳鼻咽喉科へ。',
      refs:[hyoid,uams,neckFascia,swallowing]
    },
    {
      id:'sternohyoid', region:'neck', name:'胸骨舌骨筋', kana:'きょうこつぜっこつきん', en:'Sternohyoid', depth:'中間層',
      origin:'胸骨柄後面、鎖骨胸骨端の後面付近',
      insertion:'舌骨体の下縁、肩甲舌骨筋の付着部より内側',
      nerve:'頸神経ワナ（C1〜C3）',
      action:'挙上した舌骨を下方へ戻し、舌骨上筋群が働く時の支点を安定させる。',
      landmark:'前頸部の正中を挟んで縦に並ぶ細長い筋。舌骨下筋群の中では浅い層で、胸骨甲状筋と甲状舌骨筋を覆う。',
      fascia:'頸筋膜の気管前葉の筋性部に包まれる。さらに奥には喉頭・気管や甲状腺を包む臓側の層がある。',
      trigger:'飲み込みで上下する前頸部の動きには、喉頭と舌骨を連動させる複数の筋が関わる。のどの詰まり感をこの筋のこりだけで説明しない。',
      care:'前頸部の正中を圧迫しない。食べ物がつかえる症状がある場合は医療機関へ。呼吸が困難な場合は直ちに119番。',
      refs:[infrahyoid,uams,investing,swallowing,emergency]
    },
    {
      id:'omohyoid', region:'neck', name:'肩甲舌骨筋', kana:'けんこうぜっこつきん', en:'Omohyoid', depth:'中間層',
      origin:'肩甲骨上縁の肩甲切痕より内側（下腹）',
      insertion:'中間腱から上腹を経て舌骨体の下縁に付く。',
      nerve:'頸神経ワナ（C1〜C3）',
      action:'舌骨を下げて安定させる。左右の上腹は舌骨をやや外側・後方にも引く。',
      landmark:'下腹が鎖骨の上を斜めに横切り、胸鎖乳突筋の奥で中間腱を経て上腹に移る。上腹は胸骨舌骨筋の外側に並ぶ。',
      fascia:'中間腱は深頸筋膜の線維性の輪で鎖骨付近につなぎ止められる。筋の力が途中で方向を変える仕組み。',
      trigger:'肩甲骨から舌骨まで続く解剖学的な経路がある一方、肩のこりと嚥下時の違和感が同じ原因とは限らない。鎖骨上の硬さだけでは同定できない。',
      care:'鎖骨の上には神経や血管が集まる。中間腱を探って押さず、嚥下時に膨らむしこりや違和感があれば医療機関へ。',
      refs:[infrahyoid,uams,scalenes,swallowing]
    },
    {
      id:'sternothyroid', region:'neck', name:'胸骨甲状筋', kana:'きょうこつこうじょうきん', en:'Sternothyroid', depth:'深層',
      origin:'胸骨柄後面と第1肋軟骨付近',
      insertion:'甲状軟骨外面の斜線',
      nerve:'頸神経ワナ（主にC2・C3）',
      action:'甲状軟骨を下方へ引いて喉頭を下げる。舌骨に直接は付着しない。',
      landmark:'胸骨舌骨筋の奥を通る。甲状軟骨で止まる胸骨甲状筋と、そのすぐ上で舌骨へ続く甲状舌骨筋の位置を対にして覚える。',
      fascia:'気管前葉の筋性部に含まれ、甲状腺の前外側に接する。停止部の甲状軟骨は喉頭の骨格で、甲状腺とは異なる。',
      trigger:'前頸部の圧痛には甲状腺や喉頭周囲の状態も関わり得る。声の出しづらさや腫れがある時は、筋性の痛みと決めずに経過を確認する。',
      care:'甲状軟骨や甲状腺を押さえない。前頸部の腫れや声のかすれが続く場合は受診し、急な呼吸困難なら119番。',
      refs:[infrahyoid,uams,investing,emergency]
    },
    {
      id:'thyrohyoid', region:'neck', name:'甲状舌骨筋', kana:'こうじょうぜっこつきん', en:'Thyrohyoid', depth:'深層',
      origin:'甲状軟骨外面の斜線',
      insertion:'舌骨体から大角にかけての下縁',
      nerve:'舌下神経（XII）に伴走する第1頸神経（C1）前枝の線維',
      action:'喉頭が固定されると舌骨を下げ、舌骨が固定されると喉頭を引き上げる。',
      landmark:'甲状軟骨と舌骨の間を短く結ぶ。舌骨下筋群のうち、頸神経ワナを経由せずに運動線維を受ける筋。',
      fascia:'胸骨舌骨筋の奥で甲状舌骨膜に重なる。膜と筋はどちらも舌骨と甲状軟骨の間にあり、役割は支持と能動的な運動に分かれる。',
      trigger:'飲み込む瞬間の喉の横の痛みは、筋や膜、喉頭内部のいずれでも起こり得る。圧痛を再現させる方法で発生源を決めない。',
      care:'舌骨や喉頭をつまんで動かさない。飲み込みづらさや食事中のむせ、食後の湿った声は医療機関に相談する。',
      refs:[infrahyoid,uams,investing,swallowing]
    }
  );
  window.sources.push(...sources);
})();

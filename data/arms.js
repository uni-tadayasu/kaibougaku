// 上腕・前腕の外在筋と手の内在筋。層は各区域における主な筋腹の位置を示す。
(() => {
  const sources = [];
  const source = (url, title, publisher) => {
    sources.push({url, title, publisher});
    return url;
  };
  const stat = (number, title) => source('https://www.ncbi.nlm.nih.gov/books/NBK' + number + '/', 'Anatomy, Shoulder and Upper Limb, ' + title, 'StatPearls / NCBI Bookshelf');
  const joa = (slug, title) => source('https://www.joa.or.jp/public/sick/condition/' + slug + '.html', title, '日本整形外科学会');
  const pub = (id, title, journal) => source('https://pubmed.ncbi.nlm.nih.gov/' + id + '/', title, journal);
  const pmc = (id, title) => source('https://pmc.ncbi.nlm.nih.gov/articles/PMC' + id + '/', title, 'PubMed Central');
  const anatomy = source('https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/muscle-tables/muscles-of-the-upper-limb/', 'Muscles of the Upper Limb', 'University of Arkansas for Medical Sciences');
  const arm = stat(554420, 'Arm Muscles');
  const forearm = stat(536975, 'Forearm Muscles');
  const compartments = stat(539784, 'Forearm Compartments');
  const hand = stat(539810, 'Hand Intrinsic Muscles');
  const nerve = source('https://www.aafp.org/afp/2021/0301/p275', 'Peripheral Nerve Entrapment and Injury in the Upper Extremity', 'American Family Physician');
  const tendons = source('https://handthology.assh.org/chapters/hand-wrist-soft-tissue/tendinopathies?sec=summary&tab=summary', 'Hand and Wrist · Tendinopathies', 'American Society for Surgery of the Hand');
  const handImaging = source('https://pmc.ncbi.nlm.nih.gov/articles/pmid/41506640/', 'Imaging of the intrinsic muscles of the hand – part I', 'PubMed Central');
  const elbow = source('https://www.tims.nhs.uk/wp-content/uploads/2021/12/elbow-pain-information-booklet.pdf#page=13', 'Elbow pain（PDF・上腕二頭筋腱と三頭筋腱の損傷）', 'Versus Arthritis / NHS');
  const flexor = source('https://www.bssh.ac.uk/patients/conditions/26/flexor_tendon_injury', 'Flexor tendon injury', 'British Society for Surgery of the Hand');
  const extensor = source('https://www.bssh.ac.uk/patients/conditions/27/extensor_tendon_injury', 'Extensor tendon injury', 'British Society for Surgery of the Hand');
  const thumb = source('https://www.bssh.ac.uk/patients/conditions/30/thumb_extensor_tendon_epl_rupture', 'Thumb extensor tendon (EPL) rupture', 'British Society for Surgery of the Hand');
  const brachialis = pub(25379497, '腱板疾患に上腕痛を伴う患者と上腕筋のトリガーポイント（予備研究）', 'Suh ほか · Ann Rehabil Med, 2014');
  const biceps = pub(42178597, 'Prevalence of Myofascial Pain Syndrome Among Overhead Athletes With Neck and Shoulder Pain: A Cross-Sectional Study', 'PubMed');
  const triceps = pmc(11881877, 'An overlooked cause of upper extremity pain: myofascial trigger points of the triceps muscle and dry needling protocol');
  const anconeus = pmc(13398567, 'Functional compartmentalization of the anconeus: A three-dimensional study of muscle morphology and innervation patterns');
  const lateral = pub(17449997, '外側肘痛患者における前腕筋のトリガーポイントと関連痛', 'Fernández-Carnero ほか · Clin J Pain, 2007');
  const dorsal = pub(26000673, 'Referred pain patterns of the third and fourth dorsal interosseous muscles', 'Choi ほか · Pain Physician, 2015');
  const fcr = pmc(11331238, 'Flexor Carpi Radialis Tendinitis: A Case Series and Algorithm');
  const median = pmc(4579740, 'Normal and sonographic anatomy of selected peripheral nerves. Part I: the median nerve');
  const radial = joa('radial_nerve_palsy','橈骨神経麻痺');
  const interosseous = joa('anterior_interosseous_nerve_palsy','前骨間神経麻痺と後骨間神経麻痺');
  const cubital = joa('cubital_tunnel_syndrome','肘部管症候群');
  const carpal = joa('carpal_tunnel_syndrome','手根管症候群');
  const tennis = joa('lateral_epicondylitis','テニス肘（上腕骨外側上顆炎）');
  const deQuervain = joa('de_quervain_disease','ドケルバン病（狭窄性腱鞘炎）');
  const snapping = joa('snapping_finger','ばね指（弾発指）');
  const dupuytren = joa('dupuytrens_contracture','デュピュイトラン拘縮');
  const cm = joa('rhizarthrosis','母指CM関節症');
  const scaphoid = joa('scaphoid_fracture','舟状骨骨折');

  const thenar = pmc(12116167, 'Ultrasound-Guided Botulinum Toxin Injections for Hand Spasticity（母指球の解剖）');
  const pinch = pub(22117923, 'Restoration of pinch in intrinsic muscles of the hand', 'Hand Clinics, 2012');
  const climbing = pub(12631495, 'Lumbrical tears in rock climbers', 'Schweizer · J Hand Surg Br, 2003');
  const cycling = pub(12382163, 'Handlebar palsy（自転車による尺骨神経深枝の圧迫）', 'Capitani & Beer · J Neurol, 2002');
  const pronatorPain = pub(15964683, 'Referred pain pattern of the pronator quadratus muscle', 'Hwang ほか · Pain, 2005');
  const abductorPain = pub(16034228, 'Referred pain pattern of the abductor pollicis longus muscle', 'Hwang ほか · Am J Phys Med Rehabil, 2005');

  const pisiform = pub(9725576, 'Mechanical strain at the pisotriquetral joint', 'PubMed');
  const bicepsTendon = pub(30422594, 'Proximal Biceps Tendinitis and Tendinopathy', 'StatPearls / PubMed');
  const links = pub(2380523, 'Anatomy of the juncturae tendinum of the hand', 'von Schroeder ほか · J Hand Surg Am, 1990');
  const pronator = pub(41299907, 'A Rare Cause of Forearm Pain: Two Cases with Pronator Teres Syndrome', 'Yuruk ほか · Pain Med Case Rep, 2022');
  const armMuscles = stat(482410, 'Muscles');

  window.atlas.push(
    {
      id:'biceps-brachii', region:'arm', name:'上腕二頭筋', kana:'じょうわんにとうきん', en:'Biceps brachii', depth:'浅層',
      origin:'長頭は肩甲骨の関節上結節と上方関節唇、短頭は烏口突起の先端。',
      insertion:'橈骨粗面。上腕二頭筋腱膜を介して前腕筋膜にもつく。',
      nerve:'筋皮神経（主にC5・C6）',
      action:'肘を曲げ、前腕を回外して手のひらを上に向ける。肘を曲げた姿勢で回外力を発揮しやすく、肩の屈曲にも加わる。',
      landmark:'力こぶを作る上腕前面の筋。長頭腱は肩の前で上腕骨の結節間溝を通る。肘の前では、筋腹が細い腱に移る。',
      fascia:'肘の前で腱膜が内側に扇状に広がる。その深部を上腕動脈と正中神経が通る。',
      trigger:'首や肩に痛みがあり、腕を頭上に振り上げる競技をする人では上腕二頭筋にもトリガーポイントが報告されている。肩前面の腱に沿う痛みと、上腕中央の筋腹の圧痛を分けて考える。',
      care:'荷物を持った瞬間の肘の痛みに、内出血・力こぶの変形・回外力の低下が伴う場合は腱断裂を疑い、施術を避けて速やかに受診を勧める。',
      refs:[arm,median,bicepsTendon,biceps,elbow]
    },
    {
      id:'brachialis', region:'arm', name:'上腕筋', kana:'じょうわんきん', en:'Brachialis', depth:'深層',
      origin:'上腕骨前面の下半分と隣接する筋間中隔。',
      insertion:'尺骨粗面と尺骨鉤状突起。',
      nerve:'主に筋皮神経（C5・C6）。外側の一部に橈骨神経の枝が入ることがある。',
      action:'肘を曲げる。回内・回外で橈骨が回っても、尺骨につくため力を伝えやすい。',
      landmark:'上腕二頭筋の下に広く位置し、遠位部は二頭筋の両脇に現れる。手のひらを下に向けて物を持ち上げる際にも働く。',
      fascia:'前方の筋区画で上腕骨に接し、肘窩の床をつくる。外側で腕橈骨筋との間を橈骨神経が通る。',
      trigger:'腱板疾患に上腕痛が伴う人を対象に、上腕筋のトリガーポイントを調べた小規模な報告がある。上腕に痛みがあっても肩の動きとの関係を見落とさない。',
      care:'肘窩から筋腹を探って深く押さない。前腕や手に電撃感が走れば、圧を直ちに解除する。',
      refs:[arm,anatomy,brachialis]
    },
    {
      id:'coracobrachialis', region:'arm', name:'烏口腕筋', kana:'うこうわんきん', en:'Coracobrachialis', depth:'深層',
      origin:'肩甲骨の烏口突起先端。',
      insertion:'上腕骨体内側の中央付近。',
      nerve:'筋皮神経（主にC5〜C7）',
      action:'上腕を前へ上げる肩関節屈曲と、体側へ引き寄せる内転を助ける。肘はまたがない。',
      landmark:'上腕のつけ根の前内側で、上腕二頭筋短頭の内側から深部を走る。手を反対の脇へ近づける際に、ほかの肩周囲筋と協調する。',
      fascia:'短頭と起始腱を共有する。筋皮神経は通常この筋を貫き、上腕二頭筋と上腕筋の間に入る。',
      trigger:'烏口突起付近には小胸筋と上腕二頭筋短頭も付着する。ここに圧痛があっても、烏口腕筋だけに由来するかは触れただけでは決めにくい。',
      care:'腋の奥や上腕内側には神経・血管が密集する。深部の一点を狙わず、前腕外側にしびれが出たら中止する。',
      refs:[arm,anatomy,nerve]
    },
    {
      id:'triceps-brachii', region:'arm', name:'上腕三頭筋', kana:'じょうわんさんとうきん', en:'Triceps brachii', depth:'浅層',
      origin:'長頭は肩甲骨の関節下結節。外側頭は上腕骨後面の橈骨神経溝より上、内側頭は同溝より下。',
      insertion:'尺骨の肘頭。',
      nerve:'橈骨神経（主にC7・C8）',
      action:'肘を伸ばす。肩をまたぐ長頭は肩の伸展・内転にも働き、腕を後方へ引く。',
      landmark:'上腕後面で長頭は内側、外側頭は外側に見える。内側頭の大部分はその深部にあり、肘に近づくと表層に現れる。',
      fascia:'三頭は上腕後方の筋区画を占め、幅広い腱となり肘頭へ向かう。上腕骨後面には橈骨神経と上腕深動脈が走る。',
      trigger:'臨床報告では肩の後ろ、上腕後面、肘頭から前腕背側へ広がる痛みが記載されている。首から腕に響く痛みとも範囲が重なる。',
      care:'転倒後に肘の後ろが腫れ、自力で肘を伸ばしにくい場合、停止腱の損傷などを考え速やかに受診を勧める。',
      refs:[arm,anatomy,triceps,elbow]
    },
    {
      id:'anconeus', region:'arm', name:'肘筋', kana:'ちゅうきん', en:'Anconeus', depth:'浅層',
      origin:'上腕骨外側上顆の後面。',
      insertion:'肘頭外側と尺骨後面の近位部。',
      nerve:'橈骨神経',
      action:'上腕三頭筋とともに肘を伸ばし、肘の安定に関わる。',
      landmark:'外側上顆、肘頭、尺骨後縁を目印にすると、肘の後外側に小さな三角形を描く。',
      fascia:'上腕三頭筋の遠位外側に続き、深部には肘関節包がある。前腕では尺側手根伸筋と隣り合う。',
      trigger:'外側上顆のすぐ後ろの圧痛は、共通伸筋腱の起始部や関節周囲の痛みと近い。肘の伸展時と手首を反らす時のどちらで痛むかも記録する。',
      care:'肘頭に熱感や袋状の腫れがある場合は、滑液包の炎症などがあり得るため揉まずに医療機関へ。',
      refs:[anatomy,anconeus,elbow,tennis]
    },
    {
      id:'brachioradialis', region:'arm', name:'腕橈骨筋', kana:'わんとうこつきん', en:'Brachioradialis', depth:'浅層',
      origin:'上腕骨の外側顆上稜の近位約3分の2と外側筋間中隔。',
      insertion:'橈骨茎状突起の基部、外側面。',
      nerve:'橈骨神経（主にC5・C6）',
      action:'親指を上に向けた中間位で肘を曲げやすい。前腕を回内・回外の両端から中間位へ戻す動きも助ける。',
      landmark:'マグカップを持ち上げる姿勢で、肘の少し上から前腕の親指側へ盛り上がる。手首をまたがない点が手根伸筋との違い。',
      fascia:'長・短橈側手根伸筋と前腕外側の筋群をつくる。遠位では腱の深部に橈骨神経浅枝が近接する。',
      trigger:'外側肘痛の研究では20人中10人で、腕橈骨筋から誘発された痛みが普段の肘・前腕痛と似ていた。局所の圧痛と離れて感じる痛みは区別する。',
      care:'手背の親指側にしびれが走るときは、橈骨神経浅枝の刺激も考え圧迫をやめる。',
      refs:[anatomy,compartments,nerve,lateral,radial]
    },
    {
      id:'pronator-teres', region:'arm', name:'円回内筋', kana:'えんかいないきん', en:'Pronator teres', depth:'浅層',
      origin:'上腕頭は上腕骨内側上顆付近、尺骨頭は尺骨鉤状突起の内側。',
      insertion:'橈骨体中央の外側面。',
      nerve:'正中神経（主にC6・C7）',
      action:'前腕を回内して手のひらを下へ向ける。肘の屈曲も補助する。',
      landmark:'肘の内側から前腕の親指側に斜めに走り、肘窩の内側縁を形づくる。手首まで伸びる屈筋群より走行が短い。',
      fascia:'上腕頭は屈筋群の共通起始部に連なる。正中神経は多くの場合、上腕頭と尺骨頭の間を通る。',
      trigger:'仕事で前腕を繰り返し回内し、正中神経の圧迫が起きた症例がある。肘の内側で筋腹を押すと痛む場合も、内側上顆の痛みや手のしびれの有無が手掛かりになる。',
      care:'前腕の掌側のうずきに母指・示指のしびれが伴えば、正中神経の絞扼も考える。両頭間を押し込まない。',
      refs:[forearm,anatomy,median,nerve,pronator]
    },
    {
      id:'flexor-carpi-radialis', region:'arm', name:'橈側手根屈筋', kana:'とうそくしゅこんくっきん', en:'Flexor carpi radialis', depth:'浅層',
      origin:'上腕骨内側上顆の共通屈筋腱。',
      insertion:'主に第2中手骨底の掌側。第3中手骨底にも腱の一部が伸びる。',
      nerve:'正中神経（主にC6・C7）',
      action:'手首を掌側に曲げる掌屈と、親指側へ倒す橈屈に働く。',
      landmark:'手首の掌側で、中央の長掌筋腱より親指側を縦に走る腱。橈骨動脈の拍動はこの腱のさらに親指側にある。',
      fascia:'腱は屈筋支帯の橈側で大菱形骨の溝に沿う独自の通路を通る。正中神経が通る手根管とは区別する。',
      trigger:'前腕の筋腹に圧痛がある場合と、手首の親指側で掌屈時に腱に沿って痛む場合がある。後者では腱の障害も候補に入る。',
      care:'拍動部を持続的に圧迫しない。手首に急な腫れや内出血があれば、腱の状態を医療機関で評価する。',
      refs:[anatomy,forearm,fcr]
    },
    {
      id:'palmaris-longus', region:'arm', name:'長掌筋', kana:'ちょうしょうきん', en:'Palmaris longus', depth:'浅層',
      origin:'上腕骨内側上顆の共通屈筋腱。',
      insertion:'手掌腱膜と屈筋支帯。',
      nerve:'正中神経（主にC7・C8）',
      action:'手掌腱膜を緊張させ、手首の掌屈を補助する。',
      landmark:'母指と小指の腹を合わせ、軽く手首を曲げると中央に腱が浮かぶことがある。生まれつき片側または両側にない人もいる。',
      fascia:'長い腱が屈筋支帯の表面を越え、手掌中央で扇状に広がる腱膜に移行する。',
      trigger:'手首で浮き出る細い硬さは、筋が収縮したときの正常な腱でもみられる。痛む場所が前腕の筋腹か手掌内のしこりかを区別する。',
      care:'手のひらに硬いすじがあり、皮膚が引きつれて指が伸びにくい場合は、デュピュイトラン拘縮などの評価を優先する。',
      refs:[anatomy,forearm,dupuytren]
    },
    {
      id:'flexor-carpi-ulnaris', region:'arm', name:'尺側手根屈筋', kana:'しゃくそくしゅこんくっきん', en:'Flexor carpi ulnaris', depth:'浅層',
      origin:'上腕頭は内側上顆。尺骨頭は肘頭内側と尺骨後縁の近位部。',
      insertion:'豆状骨。豆鉤靱帯と豆中手靱帯を介して有鉤骨鉤と第5中手骨底へ続く。',
      nerve:'尺骨神経（主にC8・T1）',
      action:'手首を掌屈し、小指側に倒す尺屈にも働く。',
      landmark:'前腕の小指側の縁を縦走する。手首の掌側にある丸い豆状骨まで腱をたどれる。',
      fascia:'肘の内側で二つの起始頭の間を尺骨神経が通る。遠位では豆状骨を介して小指球の筋や靱帯とつながる。',
      trigger:'手首の豆状骨周辺の圧痛には、尺側手根屈筋腱の付着部や、豆状骨と三角骨の間の関節も関わり得る。小指・環指の感覚変化は別の所見として扱う。',
      care:'内側上顆の後ろと豆状骨の親指側では尺骨神経の圧迫に注意。しびれや指の開きにくさが続けば受診を勧める。',
      refs:[anatomy,forearm,pisiform,cubital,nerve]
    },
    {
      id:'flexor-digitorum-superficialis', region:'arm', name:'浅指屈筋', kana:'せんしくっきん', en:'Flexor digitorum superficialis', depth:'中間層',
      origin:'上腕尺骨頭は上腕骨内側上顆、尺側側副靱帯、尺骨鉤状突起。橈骨頭は橈骨前縁。',
      insertion:'示指〜小指の中節骨の両側。',
      nerve:'正中神経（主にC7〜T1）',
      action:'第2〜5指の近位指節間関節（PIP関節）を曲げる。指のつけ根や手首の屈曲も助ける。',
      landmark:'前腕掌側で表層の手根屈筋と深指屈筋に挟まれる。手首ではすでに4本の腱に分かれている。',
      fascia:'手根管を通る各腱は指で二股に分かれ、その間を深指屈筋腱が通り抜ける。この配置が中節骨と末節骨の別々の動きを支える。',
      trigger:'握るときの前腕の張りと、指のつけ根の限局した圧痛や引っ掛かりは分けて考える。ばね指の「ばね」は腱と腱鞘の間で起こる。',
      care:'引っ掛かる指を無理に伸ばさない。掌側の切り傷のあとで自力で指を曲げにくい場合は、すぐに医療機関へ。',
      refs:[anatomy,forearm,snapping,flexor]
    },
    {
      id:'flexor-digitorum-profundus', region:'arm', name:'深指屈筋', kana:'しんしくっきん', en:'Flexor digitorum profundus', depth:'深層',
      origin:'尺骨の近位約4分の3の前面・内側面と前腕骨間膜。',
      insertion:'示指〜小指の末節骨底の掌側。',
      nerve:'示指・中指側は主に正中神経の前骨間神経、環指・小指側は主に尺骨神経（C8・T1）。',
      action:'第2〜5指の先端に近い遠位指節間関節（DIP関節）を曲げる。物をつかんで指先を巻き込む動きに働く。',
      landmark:'前腕掌側の小指寄りで浅指屈筋の下に広がる。指先まで届く長い腱をもつ。',
      fascia:'4本の腱は手根管を通り、手のひらで虫様筋の起始となる。指では浅指屈筋腱の二股の間を抜ける。',
      trigger:'前腕の深い圧痛だけで、どの指へ向かう筋束が痛むかを特定するのは難しい。指先を曲げる時の痛みと腱に沿う痛みも区別する。',
      care:'握っていた指が急に引かれ、指先を曲げられなくなった場合は腱の剝離などがあり得る。揉まずに速やかに整形外科へ。',
      refs:[anatomy,forearm,flexor,interosseous]
    },
    {
      id:'flexor-pollicis-longus', region:'arm', name:'長母指屈筋', kana:'ちょうぼしくっきん', en:'Flexor pollicis longus', depth:'深層',
      origin:'橈骨前面と隣接する前腕骨間膜。',
      insertion:'母指末節骨底の掌側。',
      nerve:'前骨間神経（正中神経の枝、主にC8・T1）',
      action:'親指の指節間関節（IP関節）を曲げる。親指と人差し指の先で小さな物をつまむ際に働く。',
      landmark:'前腕の掌側で深指屈筋の親指側に並ぶ。母指球にある短母指屈筋より遠く、親指の先まで腱が届く。',
      fascia:'手根管を通った腱は短母指屈筋の浅頭と深頭の間を走り、母指の腱鞘へ入る。',
      trigger:'親指のつけ根で曲げ伸ばしのたびに痛みや引っ掛かりが出る場合、前腕からの関連痛に加え、母指の屈筋腱鞘にも注目する。',
      care:'しびれがなくても、母指と示指の先を丸く合わせられないほど筋力が低下した場合は、前骨間神経の障害などの評価が必要。',
      refs:[forearm,handImaging,snapping,interosseous]
    },
    {
      id:'pronator-quadratus', region:'arm', name:'方形回内筋', kana:'ほうけいかいないきん', en:'Pronator quadratus', depth:'深層',
      origin:'尺骨遠位約4分の1の前面。',
      insertion:'橈骨遠位約4分の1の前面。',
      nerve:'前骨間神経（正中神経の枝、主にC8・T1）',
      action:'橈骨を尺骨の前に交差させ、前腕を回内する。肘の角度が変わっても回内に参加する。',
      landmark:'手首の少し上で、橈骨と尺骨を横に結ぶ四角い筋。肘に近い円回内筋とは高さも走る向きも異なる。',
      fascia:'前腕骨間膜の前で最深層を占め、指へ向かう長い屈筋腱の下に隠れる。',
      trigger:'健常者35人で筋の痛みを誘発した実験では、前腕の小指側に広がる例や、中指・環指に及ぶ例があった。分布は尺骨神経や正中神経の感覚領域と重なる。',
      care:'手首をひねった後の強い痛みや腫れを深いこりと考えて押し込まない。外傷後に回旋しにくい場合は受診を勧める。',
      refs:[anatomy,forearm,interosseous,pronatorPain]
    },
    {
      id:'extensor-carpi-radialis-longus', region:'arm', name:'長橈側手根伸筋', kana:'ちょうとうそくしゅこんしんきん', en:'Extensor carpi radialis longus', depth:'浅層',
      origin:'上腕骨の外側顆上稜の遠位約3分の1と外側筋間中隔。',
      insertion:'第2中手骨底の背側。',
      nerve:'橈骨神経（主にC6・C7）',
      action:'手首を反らす背屈と、親指側へ倒す橈屈に働く。物を握るときに手首を支える。',
      landmark:'前腕外側で腕橈骨筋の後ろに位置する。長橈側手根伸筋は人差し指の列、短橈側手根伸筋は中指の列につく。',
      fascia:'遠位で長母指外転筋・短母指伸筋が表面を斜めに横切る。手首では短橈側手根伸筋腱と伸筋支帯の第2区画を通る。',
      trigger:'外側肘痛の患者を調べた研究では、この筋への刺激に伴って普段の肘や前腕の痛みと似た痛みが生じた例がある。短橈側手根伸筋でも似た分布がみられる。',
      care:'手首の少し上で、腱の交差部に腫れやきしみがあれば交差症候群も考える。摩擦を加えず評価を優先する。',
      refs:[forearm,compartments,tendons,lateral]
    },
    {
      id:'extensor-carpi-radialis-brevis', region:'arm', name:'短橈側手根伸筋', kana:'たんとうそくしゅこんしんきん', en:'Extensor carpi radialis brevis', depth:'浅層',
      origin:'上腕骨外側上顆の共通伸筋腱。',
      insertion:'第3中手骨底の背側。',
      nerve:'主に橈骨神経深枝',
      action:'手首を背屈し、橈屈にも加わる。強く握るときに指屈筋が手首を曲げる力と釣り合う。',
      landmark:'表層の伸筋群に属するが、肘に近い筋腹は長橈側手根伸筋に一部覆われる。遠位ではその小指側を走る。',
      fascia:'肘では総指伸筋などと共通伸筋腱を形成する。手首では長橈側手根伸筋とともに第2区画に入る。',
      trigger:'外側肘痛の患者20人のうち13人では、筋への刺激でいつもの痛みに似た関連痛が生じた。筋腹の圧痛と、外側上顆にある腱の痛みは併存し得る。',
      care:'物を持ち上げる、タオルを絞るといった動作で肘外側が痛む場合、テニス肘（上腕骨外側上顆炎）も考え、腱の起始を強くこすらない。',
      refs:[forearm,armMuscles,tendons,lateral,tennis]
    },
    {
      id:'extensor-digitorum', region:'arm', name:'総指伸筋', kana:'そうししんきん', en:'Extensor digitorum', depth:'浅層',
      origin:'上腕骨外側上顆の共通伸筋腱。',
      insertion:'第2〜5指の指背腱膜を介し、中央索が中節骨底、側索の合流部が末節骨底につく。',
      nerve:'後骨間神経（橈骨神経深枝の続き、主にC7・C8）',
      action:'示指〜小指のつけ根にある中手指節関節（MP関節）を伸ばす。手の内在筋とともに指節間関節の伸展にも関わる。',
      landmark:'前腕背面の中央にあり、手の甲では4本の指に向かう腱が扇状に広がる。解剖学では「指伸筋」とも呼ぶ。',
      fascia:'手首では示指伸筋と第4区画を通る。手背では隣り合う腱を腱間結合がつなぐため、各指の伸展には連動がある。',
      trigger:'外側肘痛の患者20人のうち5人では、この筋から誘発された痛みが普段の肘や前腕の痛みと似ていた。指を伸ばす時の手背の腱痛とは位置を分けてみる。',
      care:'手首を反らせても複数の指のつけ根を自力で伸ばせない場合、後骨間神経麻痺などを考え速やかに医療機関へ。',
      refs:[forearm,anatomy,links,tendons,lateral,interosseous]
    },
    {
      id:'extensor-digiti-minimi', region:'arm', name:'小指伸筋', kana:'しょうししんきん', en:'Extensor digiti minimi', depth:'浅層',
      origin:'上腕骨外側上顆の共通伸筋腱。',
      insertion:'小指の指背腱膜。',
      nerve:'後骨間神経（橈骨神経深枝の続き）',
      action:'小指のつけ根を伸ばし、指節間関節の伸展も助ける。ほかの指と別に小指を伸ばすことに関わる。',
      landmark:'前腕背側で総指伸筋と尺側手根伸筋の間を走る細い筋。小指を伸ばすと手背の小指側で腱の動きが分かる。',
      fascia:'伸筋支帯の第5区画を単独で通り、遠位で小指の伸筋腱膜に合流する。総指伸筋の第4区画と隣り合う。',
      trigger:'手首の背側で、小指を伸ばすたびに腱に沿って痛んだり引っ掛かったりする場合は、第5区画の腱鞘にも注目する。筋腹からの関連痛だけでは説明しにくい所見である。',
      care:'小指から環指へ順に伸びにくさが広がるときは伸筋腱の障害もあり得る。特に関節リウマチがある場合は早めに手外科へ。',
      refs:[anatomy,forearm,tendons,extensor]
    },
    {
      id:'extensor-carpi-ulnaris', region:'arm', name:'尺側手根伸筋', kana:'しゃくそくしゅこんしんきん', en:'Extensor carpi ulnaris', depth:'浅層',
      origin:'上腕骨外側上顆の共通伸筋腱と尺骨後縁。',
      insertion:'第5中手骨底の背側。',
      nerve:'後骨間神経（橈骨神経深枝の続き）',
      action:'手首を背屈し、尺側手根屈筋とともに小指側へ倒す尺屈に働く。',
      landmark:'尺骨の後縁に沿い、手首の小指側を背面から通る。掌側で豆状骨につく尺側手根屈筋と対をなす。',
      fascia:'伸筋支帯の第6区画を通る。尺骨遠位の溝で腱を包む線維性の鞘が、前腕の回旋に伴う腱のずれを抑える。',
      trigger:'前腕背面の筋腹の圧痛に対し、手首の小指側で物をひねったり握ったりするときの局所痛は腱やその周囲でも起こる。',
      care:'前腕を回すと手首で腱が跳ねる感覚と痛みがある場合は、腱の不安定性も考える。繰り返し再現せずに受診を勧める。',
      refs:[anatomy,forearm,tendons]
    },
    {
      id:'supinator', region:'arm', name:'回外筋', kana:'かいがいきん', en:'Supinator', depth:'深層',
      origin:'上腕骨外側上顆、橈側側副靱帯、橈骨輪状靱帯、尺骨の回外筋稜・回外筋窩。',
      insertion:'橈骨近位約3分の1の前面・外側面・後面。',
      nerve:'橈骨神経深枝',
      action:'橈骨を外へ回して前腕を回外する。肘を伸ばした姿勢でも働き、負荷が大きいと上腕二頭筋も加わる。',
      landmark:'肘外側の深部で橈骨の上部を巻く。表層には腕橈骨筋や橈側手根伸筋群があり、体表からは直接見えない。',
      fascia:'浅層と深層の間を橈骨神経深枝が通る。近位の線維性の縁はフローゼのアーケードと呼ばれる。',
      trigger:'外側上顆から少し手首寄りの深い痛みは、回外筋の周囲を通る橈骨神経の絞扼でも生じる。圧痛の位置だけで筋由来と決めない。',
      care:'神経の通り道を狙った深圧は避ける。指が伸びにくいときはしびれがなくても後骨間神経の評価が必要。',
      refs:[anatomy,forearm,nerve,interosseous]
    },
    {
      id:'abductor-pollicis-longus', region:'arm', name:'長母指外転筋', kana:'ちょうぼしがいてんきん', en:'Abductor pollicis longus', depth:'深層',
      origin:'橈骨と尺骨の後面、前腕骨間膜。',
      insertion:'主に第1中手骨底の橈側。腱が複数に分かれることがある。',
      nerve:'後骨間神経（橈骨神経深枝の続き）',
      action:'母指の手根中手関節（CM関節）で、手のひらの面に沿って親指を人差し指から離す。手首の橈屈にも加わる。',
      landmark:'前腕背面の深部から親指側へ斜めに現れる。短母指伸筋と並び、解剖学的嗅ぎタバコ窩の親指側の縁をつくる。',
      fascia:'橈側手根伸筋腱の上を横切り、短母指伸筋腱とともに橈骨茎状突起付近の第1区画を通る。',
      trigger:'健常者15人の実験では手首の親指側のほか、中指や環指の背面にも関連痛がみられた。親指を広げる時の痛みや手首の腫れには、ドケルバン病も考える。',
      care:'腱鞘が痛む場所をこすったり、親指を握り込んで強く手首を倒したりしない。腫れや動作痛が続く場合は整形外科へ。',
      refs:[anatomy,forearm,tendons,deQuervain,abductorPain]
    },
    {
      id:'extensor-pollicis-brevis', region:'arm', name:'短母指伸筋', kana:'たんぼししんきん', en:'Extensor pollicis brevis', depth:'深層',
      origin:'橈骨遠位部の後面と前腕骨間膜。',
      insertion:'母指基節骨底の背側。',
      nerve:'後骨間神経（橈骨神経深枝の続き）',
      action:'母指の中手指節関節（MP関節）を伸ばす。親指の先を伸ばす長母指伸筋と働く関節が異なる。',
      landmark:'前腕で長母指外転筋のすぐ遠位にあり、手首ではその腱の背側を走る。基節骨まで伸びる細い腱が目印。',
      fascia:'長母指外転筋腱と第1区画を通る。この区画をさらに隔壁が分け、短母指伸筋腱が独立した通路をもつことがある。',
      trigger:'橈骨茎状突起付近では、長母指外転筋腱と短母指伸筋腱のどちらが痛みに関わるかを圧痛だけで分けにくい。痛みが前腕側か手首の骨の直上かにも注意する。',
      care:'転倒後に親指のつけ根のくぼみが痛む場合、舟状骨骨折などの可能性がある。局所を押さずに受診を勧める。',
      refs:[anatomy,tendons,deQuervain,scaphoid]
    },
    {
      id:'extensor-pollicis-longus', region:'arm', name:'長母指伸筋', kana:'ちょうぼししんきん', en:'Extensor pollicis longus', depth:'深層',
      origin:'尺骨体中央付近の後面と前腕骨間膜。',
      insertion:'母指末節骨底の背側。',
      nerve:'後骨間神経（橈骨神経深枝の続き）',
      action:'母指の指節間関節（IP関節）を伸ばす。手のひらを机に置き、親指を机から持ち上げる動きにも関わる。',
      landmark:'手首の背側から親指に向かって斜めに走る腱が、解剖学的嗅ぎタバコ窩の小指側の縁をつくる。',
      fascia:'伸筋支帯の第3区画を通り、橈骨背側のリスター結節を滑車として方向を変え、第2区画の腱の上を横切る。',
      trigger:'手首の背側で腱が向きを変える部分に痛みが出ることがある。親指側の第1区画の痛みと分けて位置を捉える。',
      care:'橈骨遠位端骨折のあと、時間がたってから急に親指の先が伸びなくなった場合も腱断裂を考え、早急に手外科へ。',
      refs:[anatomy,forearm,tendons,thumb]
    },
    {
      id:'extensor-indicis', region:'arm', name:'示指伸筋', kana:'じししんきん', en:'Extensor indicis', depth:'深層',
      origin:'尺骨遠位部の後面と前腕骨間膜。',
      insertion:'示指の指背腱膜。総指伸筋の示指腱に合流する。',
      nerve:'後骨間神経（橈骨神経深枝の続き）',
      action:'示指をほかの指から独立して伸ばす。指さし動作で、ほかの指を曲げたまま人差し指を伸ばす際に働く。',
      landmark:'前腕背側の遠位で総指伸筋の深部にある。手背では通常、示指へ向かう総指伸筋腱の小指側を並走する。',
      fascia:'総指伸筋腱と第4区画を通る。筋腹の遠位端が伸筋支帯の下まで達する個人差がある。',
      trigger:'指さしで手首の背側に痛みや引っ掛かりが出る場合、第4区画で腱や筋腹の移動が妨げられている可能性もある。',
      care:'手背を切った後、示指を単独で伸ばしにくければ、ほかの指と一緒には伸びても腱損傷を除外できない。速やかに受診する。',
      refs:[anatomy,forearm,tendons,extensor]
    },
    {
      id:'abductor-pollicis-brevis', region:'hand', name:'短母指外転筋', kana:'たんぼしがいてんきん', en:'Abductor pollicis brevis', depth:'浅層',
      origin:'屈筋支帯、舟状骨結節、大菱形骨結節付近。',
      insertion:'母指基節骨底の橈側と指背腱膜。',
      nerve:'主に正中神経反回枝（C8・T1）',
      action:'手のひらの面から垂直に親指を起こす掌側外転を行い、対立の開始にも関わる。',
      landmark:'母指球の親指寄りを形づくる表層の筋。手のひらを天井へ向け、親指を真上に起こすとふくらみが変わる。',
      fascia:'母指球筋膜の下で母指対立筋を覆う。すぐ小指側には短母指屈筋の浅頭がある。',
      trigger:'母指球の圧痛があっても、手首の親指側の腱鞘に生じる痛みと同じとは限らない。親指を起こす動作と手首を動かす動作で、痛む位置を分けてみる。',
      care:'夜間から明け方に親指〜中指がしびれ、母指球がやせたり親指を起こしにくくなったりする場合、手根管症候群の評価が必要。',
      refs:[anatomy,hand,handImaging,carpal]
    },
    {
      id:'flexor-pollicis-brevis', region:'hand', name:'短母指屈筋', kana:'たんぼしくっきん', en:'Flexor pollicis brevis', depth:'浅層',
      origin:'浅頭は屈筋支帯と大菱形骨、深頭は小菱形骨と有頭骨付近。深頭には形態差がある。',
      insertion:'橈側種子骨を介して母指基節骨底の橈側。',
      nerve:'通常は浅頭が正中神経反回枝、深頭が尺骨神経深枝（C8・T1）。二重支配などの個人差がある。',
      action:'親指のつけ根の中手指節関節（MP関節）を曲げ、指の腹を向かい合わせる動作を助ける。',
      landmark:'母指球の中央寄りで、浅頭は短母指外転筋と並ぶ。末節骨まで伸びる長母指屈筋との違いは、主に曲げる関節にある。',
      fascia:'長母指屈筋の腱が浅頭と深頭の間を通る。停止側の種子骨は母指MP関節の掌側に位置する。',
      trigger:'母指球のふくらみの圧痛と、親指のつけ根で種子骨や腱鞘の位置に一致する圧痛を分けて捉える。後者は曲げ伸ばしの際に引っ掛かりを伴うことがある。',
      care:'親指が急に跳ねたり、曲がったまま戻らなかったりする場合は、ばね指などを考え無理に動かさない。',
      refs:[hand,handImaging,thenar,snapping]
    },
    {
      id:'opponens-pollicis', region:'hand', name:'母指対立筋', kana:'ぼしたいりつきん', en:'Opponens pollicis', depth:'深層',
      origin:'大菱形骨結節と屈筋支帯。',
      insertion:'第1中手骨体の橈側縁。',
      nerve:'主に正中神経反回枝（C8・T1）',
      action:'第1中手骨を手のひら側に引きながら回旋させ、親指の腹をほかの指の腹に向ける。',
      landmark:'短母指外転筋の下で第1中手骨に沿う。親指を小指へ近づけるとき、指先の曲がりより爪の向きの変化に注目すると対立を理解しやすい。',
      fascia:'母指球の深部で扇状に広がり、第1中手骨に直接つく。屈筋腱のように指先へは延びない。',
      trigger:'鍵を回す、瓶の蓋を開けるなど、親指をひねってつまむ時の痛みには母指CM関節の負荷も関わる。母指球の圧痛だけで深部の筋を特定しにくい。',
      care:'つまみ動作に伴う母指基部の腫れや変形、対立しにくさが続く場合は、関節や正中神経の評価を優先する。',
      refs:[anatomy,handImaging,cm,carpal]
    },
    {
      id:'adductor-pollicis', region:'hand', name:'母指内転筋', kana:'ぼしないてんきん', en:'Adductor pollicis', depth:'深層',
      origin:'斜頭は有頭骨と第2・3中手骨底付近。横頭は第3中手骨体の掌側。',
      insertion:'母指基節骨底の尺側、尺側種子骨と指背腱膜。',
      nerve:'主に尺骨神経深枝（C8・T1）',
      action:'親指を手のひら側へ引き寄せる。鍵やカードを親指と人差し指の側面で挟む動きに働く。',
      landmark:'親指と人差し指の間の水かきに相当する第1指間の深部で、手背寄りにある第1背側骨間筋の掌側を占める。',
      fascia:'橈骨動脈は斜頭と横頭の間を通り、手掌の深部で深掌動脈弓をつくる。掌側には示指の屈筋腱と第1虫様筋が重なる。',
      trigger:'つまみ作業後の第1指間の圧痛には、示指を安定させる第1背側骨間筋も関わり得る。同じ場所が痛んでも、親指と人差し指のどちらを動かす時かで手掛かりが変わる。',
      care:'指間を強く挟まない。カードを挟めず親指の先を曲げて補うような変化があれば、尺骨神経の障害も考える。',
      refs:[anatomy,handImaging,nerve,pinch,stat(526059,'Hand Adductor Pollicis')]
    },
    {
      id:'palmaris-brevis', region:'hand', name:'短掌筋', kana:'たんしょうきん', en:'Palmaris brevis', depth:'浅層',
      origin:'手掌腱膜の尺側縁と屈筋支帯付近。',
      insertion:'小指球の尺側の皮膚と筋膜。',
      nerve:'尺骨神経浅枝（C8・T1）',
      action:'小指側の皮膚を手のひらの中央へ寄せる。物を握るときに小指球の皮膚にしわをつくる。',
      landmark:'手のひらの小指側の皮下を横切る薄い筋。骨から骨へ走る小指の筋よりも皮膚の近くにある。',
      fascia:'手掌筋膜が短掌筋と深部の小指球筋群を隔てる。深部に尺骨神経と血管が通る。',
      trigger:'握るときに小指球の皮膚に寄るしわは、正常な収縮でも現れる。一時的なくぼみを筋の硬結やトリガーポイントの証拠にしない。',
      care:'手のひらの付け根を支点にした姿勢で小指側がしびれる場合は、ギヨン管付近の圧迫に注意し荷重をやめる。',
      refs:[anatomy,handImaging,nerve]
    },
    {
      id:'abductor-digiti-minimi-hand', region:'hand', name:'小指外転筋', kana:'しょうしがいてんきん', en:'Abductor digiti minimi (hand)', depth:'浅層',
      origin:'豆状骨、尺側手根屈筋腱、豆鉤靱帯。',
      insertion:'小指基節骨底の尺側。指背腱膜への付着には個人差がある。',
      nerve:'尺骨神経深枝（C8・T1）',
      action:'手を広げるとき小指を環指から離す。小指のつけ根の屈曲にも加わる。',
      landmark:'小指球の外縁を豆状骨から小指のつけ根へ縦に走る。小指を外に広げると輪郭が変わる。',
      fascia:'起始側で尺側手根屈筋腱と連なり、反対側の縁は短小指屈筋と接する。小指対立筋はさらに深い。',
      trigger:'小指球の縁の筋腹にある圧痛と、手首寄りの豆状骨周辺の痛みでは関係する組織が異なる。小指の感覚が鈍い場合は神経にも注目する。',
      care:'小指や環指の小指側のしびれ、指が開きにくい状態が続く場合は、手首だけでなく肘での尺骨神経障害も評価する。',
      refs:[hand,handImaging,cubital,nerve]
    },
    {
      id:'flexor-digiti-minimi-brevis-hand', region:'hand', name:'短小指屈筋', kana:'たんしょうしくっきん', en:'Flexor digiti minimi brevis (hand)', depth:'浅層',
      origin:'有鉤骨鉤と屈筋支帯。',
      insertion:'小指基節骨底の尺側。',
      nerve:'尺骨神経深枝（C8・T1）',
      action:'小指のつけ根の中手指節関節（MP関節）を曲げる。物の柄を小指で包み込むときに働く。',
      landmark:'小指球で小指外転筋より手掌中央に近く、小指対立筋より浅い。深指屈筋のように指の先端までは届かない。',
      fascia:'小指外転筋と停止側で近接し、筋腹や腱が一部融合する場合もある。近位の深部には尺骨神経の枝がある。',
      trigger:'小指のつけ根の掌側で痛む場合、短小指屈筋の停止部と、前腕から続く屈筋腱の腱鞘が近い。握った後の引っ掛かりの有無も手掛かりになる。',
      care:'有鉤骨鉤付近は神経に近く、押し込まない。小指の曲げ伸ばしで引っ掛かりや腫れが続く場合は手外科で評価する。',
      refs:[anatomy,handImaging,snapping,nerve]
    },
    {
      id:'opponens-digiti-minimi-hand', region:'hand', name:'小指対立筋', kana:'しょうしたいりつきん', en:'Opponens digiti minimi', depth:'深層',
      origin:'有鉤骨鉤と屈筋支帯。',
      insertion:'第5中手骨体の尺側縁。',
      nerve:'尺骨神経深枝（C8・T1）',
      action:'第5中手骨を手のひら側へ引いて回旋させ、小指球を親指へ近づける。手のひらをお椀の形にくぼませる動きに加わる。',
      landmark:'小指外転筋と短小指屈筋の下で第5中手骨に沿う。小指の先を曲げるだけの動きと、手のひら全体を丸める動きの違いが目安。',
      fascia:'小指球の筋区画の深部を占める。近位で尺骨神経深枝が小指球筋群の中を通り、手のひらの奥へ向かう。',
      trigger:'自転車のハンドルを長く握ったあとの小指球の痛みや疲れは、筋への負荷と手のひらへの外圧が重なる。圧痛だけでは両者を判別できない。',
      care:'圧を除いても手指の細かい動作が難しい場合は、しびれがなくても尺骨神経深枝の障害があり得るため受診を勧める。',
      refs:[anatomy,handImaging,nerve,cycling]
    },
    {
      id:'lumbricals-hand', region:'hand', name:'虫様筋（手）', kana:'ちゅうようきん', en:'Lumbricals of the hand', depth:'中間層',
      origin:'深指屈筋腱。第1・2虫様筋は各腱の橈側、第3・4虫様筋は通常、隣り合う2本の腱から起こる。',
      insertion:'第2〜5指の指背腱膜の橈側。',
      nerve:'第1・2は主に正中神経、第3・4は主に尺骨神経深枝（C8・T1）。',
      action:'指のつけ根（MP関節）を曲げながら、その先の二つの関節（PIP・DIP関節）を伸ばす動作を助ける。',
      landmark:'手掌中央で長い屈筋腱に寄り添う4本の細い筋。指のつけ根だけを曲げて指先をそろえる動きには骨間筋も働く。',
      fascia:'骨に直接つかず、掌側の深指屈筋腱を起点に指の親指側を回り、背側の伸筋機構に力を伝える。',
      trigger:'クライミングで一本の指に体重をかけ、隣の指を強く曲げた際に起きた虫様筋損傷の報告がある。隣り合う腱の移動量に差が生じると、両方の腱につく筋が引き伸ばされる。',
      care:'強く引かれた直後から指の間の奥が痛むときは損傷を考える。痛みを再現するために指を別々に強く引かない。',
      refs:[anatomy,hand,handImaging,climbing]
    },
    {
      id:'dorsal-interossei-hand', region:'hand', name:'背側骨間筋（手）', kana:'はいそくこっかんきん', en:'Dorsal interossei of the hand', depth:'深層',
      origin:'隣り合う2本の中手骨の向かい合う面。第1〜4の計4筋。',
      insertion:'示指の橈側、中指の両側、環指の尺側で、基節骨底と指背腱膜につく。',
      nerve:'尺骨神経深枝（C8・T1）',
      action:'中指を基準に示指・中指・環指を開く。中指は両方向へ動く。指のつけ根の屈曲と指節間関節の伸展も助ける。',
      landmark:'第1背側骨間筋は親指と示指の間の手背側にあり、示指を親指側に開くと盛り上がる。残り3筋は第2〜5中手骨の間に並ぶ。',
      fascia:'二つの骨から筋線維が中央の腱へ集まる羽状の構造。第1背側骨間筋の掌側には母指内転筋が重なる。',
      trigger:'健常者20人の実験では、第3背側骨間筋から中指と環指の間へ、第4背側骨間筋から環指と小指の間や小指球へ痛みが広がった。指先に及ぶ例もあり、尺骨神経の症状と分布が重なる。',
      care:'第1指間がやせる、指が開きにくいなどの変化があれば神経の評価を優先する。実験で得た関連痛の分布だけでは診断できない。',
      refs:[anatomy,handImaging,dorsal,cubital]
    },
    {
      id:'palmar-interossei-hand', region:'hand', name:'掌側骨間筋（手）', kana:'しょうそくこっかんきん', en:'Palmar interossei of the hand', depth:'深層',
      origin:'通常は第2中手骨の尺側、第4・5中手骨の橈側。いずれも中指を向く面から起こる。',
      insertion:'示指の尺側、環指と小指の橈側で、基節骨底と指背腱膜につく。',
      nerve:'尺骨神経深枝（C8・T1）',
      action:'示指・環指・小指を中指へ寄せる。指の間で紙を挟むときに働き、指のつけ根の屈曲と指節間関節の伸展も助ける。',
      landmark:'手のひらの深部で中手骨に沿う。一般に3筋で、中指を両側から動かす背側骨間筋との役割の違いが分かりやすい。',
      fascia:'主に一本の中手骨から筋線維が出る半羽状の筋。手掌側には長い屈筋腱や虫様筋が重なり、停止側で伸筋機構につながる。',
      trigger:'指の間に圧痛を感じても、隣接する背側骨間筋や指のつけ根の関節が近い。背側骨間筋の関連痛研究をそのまま掌側の筋に当てはめることはできない。',
      care:'指が寄りにくく物を落とす、手背の骨の間が目立ってくるといった変化があれば、しびれの有無にかかわらず尺骨神経の評価を受ける。',
      refs:[anatomy,hand,handImaging,dorsal,nerve]
    }
  );
  window.sources.push(...sources);
})();

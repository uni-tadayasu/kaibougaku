// 胸郭・呼吸と腹部・骨盤底。隣接する構造と、体表から同定できる範囲を分けて記載。
;(() => {
  const publisher = 'Texas Tech University Health Sciences Center El Paso';
  const thorax = 'https://www.ncbi.nlm.nih.gov/sites/books/NBK538321/';
  const ribTable = 'https://anatomy.ttuhscep.edu/anatomytables/muscles_thorax.html';
  const breath = 'https://pubmed.ncbi.nlm.nih.gov/8519384/';
  const ribLift = 'https://www.kenhub.com/en/library/anatomy/levatores-costarum-muscles';
  const pec = 'https://www.kenhub.com/en/library/anatomy/major-pectoralis-muscle';
  const pecPain = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10966746/';
  const chestPain = 'https://www.racgp.org.au/afp/2015/august/musculoskeletal-chest-wall-pain';
  const shoulder = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6353625/';
  const emergency = 'https://www.fdma.go.jp/publication/portal/items/portal002_japanese.pdf';
  const abs = 'https://anatomy.ttuhscep.edu/anatomytables/muscles_abdomen.html';
  const side = 'https://www.kenhub.com/en/library/anatomy/the-lateral-abdominal-muscles';
  const sheath = 'https://www.ncbi.nlm.nih.gov/sites/books/NBK555983/?report=printable';
  const absPain = 'https://www.aafp.org/afp/2018/1001/p429';
  const ql = 'https://www.ncbi.nlm.nih.gov/books/NBK535407/';
  const qlPain = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12190296/';
  const urinary = 'https://www.nhs.uk/conditions/urinary-tract-infections-utis/';
  const pelvic = 'https://www.ncbi.nlm.nih.gov/sites/books/NBK556078/';
  const floor = 'https://anatomy.ttuhscep.edu/reproductive_system/pelvicwall_tables.html';
  const coccyx = 'https://www.elsevier.com/resources/anatomy/muscular-system/pelvic-diaphragm/coccygeus-muscle/24562';
  const pelvicPain = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3492521/';
  const cauda = 'https://www.cuh.nhs.uk/patient-information/back-pain/';

  const rash = 'https://www.nhs.uk/conditions/shingles/';
  const diaphragm = 'https://www.ncbi.nlm.nih.gov/books/NBK519558/?report=reader';
  const intercostalPlane = 'https://www.ncbi.nlm.nih.gov/books/NBK603717/';
  const abdominalPlane = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7808000/';

  window.atlas.push(...[
    {
      id:'pectoralis-major', region:'chest', name:'大胸筋', kana:'だいきょうきん', en:'Pectoralis major', depth:'浅層',
      origin:'鎖骨部は鎖骨内側半の前面、胸肋部は胸骨前面と主に第1〜6肋軟骨、腹部は腹直筋鞘前葉から起こる。',
      insertion:'上腕骨の大結節稜（結節間溝の外側唇）。',
      nerve:'外側胸筋神経・内側胸筋神経（C5〜T1）。',
      action:'肩関節の水平内転・内転・内旋。鎖骨部は腕を前に上げ、胸肋部は前に上げた腕を後ろへ引き戻す。',
      landmark:'前腋窩ひだをつくる扇形の筋。腕を胸の前で反対側へ寄せると、脇の前縁の輪郭が変わる。鎖骨の下で三角筋との間に溝がある。',
      fascia:'大胸筋を包む胸筋筋膜のさらに奥に、小胸筋を包む鎖骨胸筋筋膜がある。下方の線維は腹直筋鞘前葉ともつながる。',
      trigger:'心疾患などを除外した患者で、大胸筋などの圧痛に伴い、前胸部から同じ側の腕の内側へ痛みが広がる例がある。押して痛みが再現されても心疾患は除外できない。',
      care:'突然の激しい胸痛、胸を締めつける痛みが続く場合や急な息苦しさは、施術を中止して119番。乳房や腋窩の奥への圧迫は避ける。',
      refs:[pec,pecPain,chestPain,emergency]
    },
    {
      id:'external-intercostals', region:'chest', name:'外肋間筋', kana:'がいろっかんきん', en:'External intercostals', depth:'浅層',
      origin:'上位肋骨の下縁。', insertion:'すぐ下の肋骨の上縁。',
      nerve:'各肋間に対応する肋間神経（T1〜T11）。',
      action:'呼吸中の肋間を支え、吸気時に肋骨を引き上げる。とくに大きく息を吸うときに働きが増す。',
      landmark:'肋間筋の3層では最も浅い。線維は胸郭の側方で後上方から前下方へ走る。大胸筋や前鋸筋で覆われる範囲も広い。',
      fascia:'肋骨結節付近から肋骨と肋軟骨の境まで筋線維が続き、それより胸骨側は薄い外肋間膜に移行する。',
      trigger:'息を吸う動きと肋間の痛みが重なっても、肋骨や肋軟骨、胸膜に由来する痛みとの区別はつかない。呼吸時痛だけでは筋の圧痛点を特定できない。',
      care:'胸部の打撲後に限局した痛みがあるときは肋骨損傷も考え、痛みを再現しようとせず受診を勧める。急に呼吸が苦しくなったら119番。',
      refs:[thorax,breath,chestPain,emergency]
    },
    {
      id:'internal-intercostals', region:'chest', name:'内肋間筋', kana:'ないろっかんきん', en:'Internal intercostals', depth:'中間層',
      origin:'上位肋骨の肋骨溝付近と肋軟骨。', insertion:'すぐ下の肋骨と肋軟骨の上縁。',
      nerve:'各肋間に対応する肋間神経（T1〜T11）。',
      action:'骨と骨の間の部分は強く息を吐くときに肋骨を下げる。一方、胸骨に近い肋軟骨間の部分は吸気に働く。',
      landmark:'外肋間筋の奥で、胸郭の側方では前上方から後下方へ走る。前方は胸骨まで筋線維があり、外肋間筋とは分布も異なる。',
      fascia:'後方の肋骨角から脊柱側は内肋間膜に移行する。筋の深面と最内肋間筋の間を主な肋間神経・血管が通る。',
      trigger:'咳や強い呼気で脇腹が痛む場合には腹斜筋や肋骨も同時に負荷を受ける。呼気での痛みを内肋間筋だけに結びつけない。',
      care:'肋骨下縁を指先で探ると神経や血管を圧迫しうる。咳に伴う新しい胸痛や発熱は医療機関で評価する。',
      refs:[thorax,ribTable,breath,chestPain]
    },
    {
      id:'innermost-intercostals', region:'chest', name:'最内肋間筋', kana:'さいないろっかんきん', en:'Innermost intercostals', depth:'深層',
      origin:'上位肋骨の肋骨溝の内側。', insertion:'すぐ下の肋骨の内面、上縁付近。',
      nerve:'肋間神経（該当する胸神経の前枝）。',
      action:'肋間を安定させ、努力呼気では内肋間筋の働きを助けると考えられる。',
      landmark:'側胸壁で発達する最深層。内肋間筋とほぼ同方向に走るが、神経・血管の束よりも胸腔側に位置する。',
      fascia:'内面を胸内筋膜が覆い、その奥に壁側胸膜が接する。前胸壁の胸横筋、後胸壁の肋下筋と同じ深さの層を占める。',
      trigger:'神経・血管を挟んだ薄い層のため、体表の圧痛から最内層のトリガーポイントだけを判定することはできない。',
      care:'帯状に走る痛みや軽く触れただけで生じる灼熱感には神経の関与も考える。圧を深めず、発疹や痛みがあれば受診を勧める。',
      refs:[thorax,ribTable,intercostalPlane,rash]
    },
    {
      id:'transversus-thoracis', region:'chest', name:'胸横筋', kana:'きょうおうきん', en:'Transversus thoracis', depth:'深層',
      origin:'胸骨体下部と剣状突起の後面。', insertion:'主に第2〜6肋軟骨の内面。',
      nerve:'肋間神経（主にT2〜T6）。',
      action:'肋軟骨を引き下げ、強い呼気や咳、発声時の胸郭の縮小を助ける。',
      landmark:'胸郭の内側から見ると、胸骨下部を起点に外上方へ扇状に広がる。大胸筋とは胸骨や肋軟骨を隔てた位置にある。',
      fascia:'内胸動静脈が肋軟骨と胸横筋の間を縦走する。胸腔側は胸内筋膜に覆われる。',
      trigger:'胸骨の脇に痛みがあっても、表面からは胸肋関節や肋軟骨部の圧痛と胸横筋の痛みを分けられない。',
      care:'胸骨や剣状突起を押して筋に届かせようとしない。胸の中央の圧迫感が続く場合は119番。',
      refs:[ribTable,intercostalPlane,breath,chestPain,emergency]
    },
    {
      id:'subcostals', region:'chest', name:'肋下筋', kana:'ろくかきん', en:'Subcostals', depth:'深層',
      origin:'主に下位肋骨の内面、肋骨角付近。', insertion:'2〜3本下の肋骨の内面。',
      nerve:'肋間神経の分枝。',
      action:'下部胸郭で肋骨を引き下げ、努力呼気を補助する。',
      landmark:'背中側の胸壁の内面にある。隣り合う肋骨をつなぐ肋間筋と違い、間の肋骨を飛び越えて複数の肋間にまたがる。',
      fascia:'最内肋間筋と同じ層で内肋間筋に近い向きに走る。背中の体表からは背筋群と肋骨が重なる。',
      trigger:'背部の下位肋骨に沿う痛みは肋椎関節や周囲の筋からも生じる。肋骨角の圧痛を肋下筋に固有の所見として扱わない。',
      care:'下部肋骨に強い圧を加えない。突然の激しい背部痛、急な息切れを伴う場合は119番。',
      refs:[thorax,chestPain,emergency]
    },
    {
      id:'levatores-costarum', region:'chest', name:'肋骨挙筋', kana:'ろっこつきょきん', en:'Levatores costarum', depth:'深層',
      origin:'第7頸椎〜第11胸椎の横突起。', insertion:'短い束は1つ下の肋骨の結節と肋骨角の間、下部にみられる長い束は2つ下の肋骨。',
      nerve:'脊髄神経後枝の外側枝（主にC8〜T11）。',
      action:'肋骨を引き上げて吸気を補助する。胸椎の側屈・回旋にも関わる。',
      landmark:'脊柱の両側で横突起から外下方へ並ぶ小さな筋束。肋骨に付着するが、支配神経は深背筋と同じ後枝に由来する。',
      fascia:'回旋筋の外側、外肋間筋の内側に位置し、半棘筋などに覆われる。肋横突関節にも近い。',
      trigger:'背骨の少し外側から脇や前胸部へ響く痛みには、肋椎関節に関係した報告もある。胸をひねったときの痛みはこの筋だけを示さない。',
      care:'強い夜間痛や軽い外力で始まった背部痛では骨折などの可能性も考え、圧迫やひねりを避けて受診を勧める。',
      refs:[ribLift,thorax,chestPain]
    },
    {
      id:'diaphragm', region:'chest', name:'横隔膜', kana:'おうかくまく', en:'Diaphragm', depth:'深層',
      origin:'剣状突起後面、下位6対の肋骨・肋軟骨の内面、弓状靱帯、上位腰椎。通常、右脚はL1〜L3、左脚はL1〜L2に付く。',
      insertion:'中央の腱中心。',
      nerve:'運動は横隔神経（C3〜C5）。感覚は中央部が主に横隔神経、辺縁部が下位肋間神経など。',
      action:'吸気の主動筋。収縮で左右のドームが下降し、胸腔の上下径を広げる。腹壁や骨盤底と協調して腹圧にも関わる。',
      landmark:'胸腔と腹腔を隔てる筋。自然な呼吸で下部胸郭と腹壁がどう動くかを観察できるが、この動きだけで左右の筋力は決められない。',
      fascia:'内側弓状靱帯は大腰筋、外側弓状靱帯は腰方形筋の前をまたぐ。腰部との位置関係を理解する手がかりになる。',
      trigger:'腹腔鏡手術の後などに、横隔膜周辺の刺激が横隔神経を介して肩先の痛みとして感じられることがある。肩の筋に圧痛点があるとは限らない。',
      care:'肋骨弓の奥へ指を押し込まない。外傷後に腹痛と肩痛が続く場合は速やかに救急評価を受ける。急な呼吸困難や激しい腹痛は119番。',
      refs:[diaphragm,ribTable,pelvic,shoulder,emergency]
    },
    {
      id:'rectus-abdominis', region:'core', name:'腹直筋', kana:'ふくちょくきん', en:'Rectus abdominis', depth:'浅層',
      origin:'恥骨稜と恥骨結合の前面。', insertion:'第5〜7肋軟骨と胸骨剣状突起。',
      nerve:'主に胸腹神経（T7〜T11）と肋下神経（T12）。',
      action:'体幹を屈曲する。胸郭を固定すると骨盤を後傾させ、腹圧の上昇や強い呼気にも働く。',
      landmark:'白線を挟んで左右に縦走する帯状の筋。体を丸めると輪郭が出やすい。横のくびれは筋を区切る腱画にあたる。',
      fascia:'側腹筋3層の腱膜が腹直筋鞘をつくる。弓状線より下では通常、3層の腱膜がすべて腹直筋の前を通り、後葉を欠く。',
      trigger:'背中や腰に横に広がる関連痛の記載がある。一方、腹直筋の外縁に限局する小さな圧痛点には、腹壁を貫く前皮枝の絞扼が関与する場合もある。',
      care:'姿勢で痛みが変わっても腹腔内の病気は否定できない。突然の激しい腹痛、激痛の持続、吐血や血便があれば119番。',
      refs:[abs,sheath,absPain,pelvicPain,emergency]
    },
    {
      id:'external-oblique', region:'core', name:'外腹斜筋', kana:'がいふくしゃきん', en:'External abdominal oblique', depth:'浅層',
      origin:'第5〜12肋骨の外面。', insertion:'腸骨稜前部、腱膜を介して白線・恥骨結節など。',
      nerve:'主に胸腹神経（T7〜T11）と肋下神経（T12）。',
      action:'片側で体幹を同側へ倒し、反対側に回旋する。右外腹斜筋と左内腹斜筋が協調すると、胸が左を向く。両側で体幹屈曲と腹圧上昇を助ける。',
      landmark:'側腹壁3層の一番外側。多くの線維が肋骨から前下方へ走る。上方の起始部は前鋸筋、後方では広背筋の筋束と交互に並ぶ。',
      fascia:'前面の広い腱膜は腹直筋鞘前葉に加わる。下縁は上前腸骨棘と恥骨結節の間で折り返し、鼠径靱帯をつくる。',
      trigger:'側腹部から鼠径部に及ぶ関連痛が記載される。体幹の回旋時は反対側の内腹斜筋も働くため、痛む動きだけで発生源を決められない。',
      care:'立位や咳で鼠径部が膨らむ場合はヘルニアも考え、押し戻さず受診を勧める。強い腹痛が続けば119番。',
      refs:[abs,side,absPain,pelvicPain,emergency]
    },
    {
      id:'internal-oblique', region:'core', name:'内腹斜筋', kana:'ないふくしゃきん', en:'Internal abdominal oblique', depth:'中間層',
      origin:'胸腰筋膜、腸骨稜の前方約3分の2、鼠径靱帯の外側部。', insertion:'第10〜12肋骨、白線、恥骨稜・恥骨櫛付近。',
      nerve:'下位胸神経前枝（主にT7〜T12）、腸骨下腹神経・腸骨鼠径神経（L1）。',
      action:'片側で体幹を同側へ側屈・回旋させる。両側では体幹屈曲、腹圧の調節、努力呼気に関わる。',
      landmark:'外腹斜筋と腹横筋の間にある。中央の線維は腸骨稜から前上方へ向かうが、下方の線維は鼠径管をまたいで恥骨へ向かう。',
      fascia:'肋骨弓と弓状線の間では腱膜が腹直筋の前後に分かれ、鞘の前葉と後葉の両方を構成する。',
      trigger:'下腹部や鼠径部への関連痛が報告される。下腹部の手術後に傷の周囲から鼠径部へ痛むときは、腸骨鼠径神経や腸骨下腹神経の絞扼も考える。',
      care:'創部、術後の膨らみ、感覚が鈍い範囲には圧を加えない。術後に新しく生じた痛みは手術を受けた医療機関へ相談する。',
      refs:[abs,side,sheath,absPain,pelvicPain]
    },
    {
      id:'transversus-abdominis', region:'core', name:'腹横筋', kana:'ふくおうきん', en:'Transversus abdominis', depth:'深層',
      origin:'第7〜12肋骨とその肋軟骨の内面、胸腰筋膜、腸骨稜内唇、鼠径靱帯の外側部。', insertion:'白線、恥骨稜、恥骨櫛付近。',
      nerve:'下位胸神経前枝（主にT7〜T12）、腸骨下腹神経・腸骨鼠径神経（L1）。',
      action:'腹壁を引き締めて腹圧の調節、体幹の安定、息を強く吐く動作を助ける。',
      landmark:'側腹壁の最深層。主な線維はほぼ水平に走る。息を吐いて腹壁が引き込まれても、腹横筋だけが収縮したとは判断できない。',
      fascia:'内腹斜筋との間の筋膜面を腹壁の神経や血管が通る。深面を覆う腹横筋膜と、前方で白線に向かう腹横筋の腱膜は別の組織。',
      trigger:'慢性骨盤痛の文献には下腹部や鼠径部に響く例がある。内腹斜筋に記載される範囲と重なり、皮膚上の圧痛だけでは層を分けられない。',
      care:'腹横筋を狙って腹部に深く圧をかけない。痛みを伴う腹壁の膨らみや手術痕の変化は、施術前に医療機関で評価を受ける。',
      refs:[abs,side,abdominalPlane,absPain,pelvicPain]
    },
    {
      id:'pyramidalis', region:'core', name:'錐体筋', kana:'すいたいきん', en:'Pyramidalis', depth:'浅層',
      origin:'恥骨体前面と恥骨結合付近。', insertion:'臍より下の白線。',
      nerve:'主に肋下神経（T12）。',
      action:'白線の下部を下方へ引き、張力を与える。',
      landmark:'下腹部正中の左右にある小さな三角形の筋。片側または両側を欠くこともあり、左右差が直ちに異常を示すわけではない。',
      fascia:'腹直筋鞘の内部で腹直筋の下端より前に位置し、上方へ細くなりながら白線に合流する。',
      trigger:'恥骨付近の痛みとの関連が記載されるが、腹直筋の付着部や恥骨結合と近接するため、同じ場所の圧痛だけで錐体筋の関与は決められない。',
      care:'恥骨周囲はリラクゼーションで直接の圧迫対象にしない。下腹部痛に排尿痛や血尿が重なるときは速やかな受診を勧める。',
      refs:[abs,absPain,pelvicPain,urinary]
    },
    {
      id:'quadratus-lumborum', region:'core', name:'腰方形筋', kana:'ようほうけいきん', en:'Quadratus lumborum', depth:'深層',
      origin:'腸骨稜後部の内唇と腸腰靱帯。', insertion:'第12肋骨と第1〜4腰椎の肋骨突起（横突起）。',
      nerve:'肋下神経（T12）と上位腰神経前枝（L1〜L4）。',
      action:'片側で体幹を同側へ側屈させる。胸郭が固定されると同側の骨盤を引き上げる。呼吸時には第12肋骨の安定に関わる。',
      landmark:'第12肋骨と腸骨稜を結ぶ後腹壁の筋。大腰筋の外側、脊柱起立筋の前方に位置する。横から見た腰のくびれ全体が腰方形筋ではない。',
      fascia:'胸腰筋膜の層に挟まれる。横隔膜の外側弓状靱帯が上部をまたぎ、前方には肋下神経や腎臓などが近い。',
      trigger:'腰痛のある人で圧痛点が報告され、腸骨稜周囲、仙腸関節近く、殿部や大転子へ響く例がある。研究によって触診基準が異なり、痛みの分布だけで原因筋は確定しない。',
      care:'肋骨の下から腹側へ深く押し込まない。脇腹や背中の痛みに発熱・悪寒・血尿などを伴う場合は、腎臓や尿路の病気も考えて速やかに受診する。',
      refs:[abs,ql,qlPain,pelvicPain,urinary]
    },
    {
      id:'puborectalis', region:'core', name:'恥骨直腸筋', kana:'ちこつちょくちょうきん', en:'Puborectalis', depth:'深層',
      origin:'左右の恥骨の後面、恥骨結合の両側。', insertion:'直腸と肛門管の移行部の後ろで反対側の線維と合流する。',
      nerve:'肛門挙筋神経（主にS3〜S4）。陰部神経の枝などの関与には個人差がある。',
      action:'直腸肛門角を保ち便の漏れを防ぐ。排便時にゆるむことで角度が開き、便の通過を助ける。',
      landmark:'肛門挙筋の一部で、直腸の後ろから両側をU字状に囲む。肛門管を輪状に囲む外肛門括約筋と位置・走行が異なる。',
      fascia:'恥骨尾骨筋の内側で骨盤底の開口部に沿い、外肛門括約筋や隣接する肛門挙筋の筋束と近接する。',
      trigger:'慢性骨盤痛の女性を対象とした総説では、肛門挙筋前部から会陰部や恥骨上部に響く例がある。排便のしにくさには筋の弛緩や協調の問題も関わりうる。',
      care:'リラクゼーションで直腸内の触診や会陰の圧迫は行わない。排便痛が続く場合は消化器科や肛門科へ。血便や黒色便があるときは119番。',
      refs:[pelvic,floor,pelvicPain,emergency]
    },
    {
      id:'pubococcygeus', region:'core', name:'恥骨尾骨筋', kana:'ちこつびこつきん', en:'Pubococcygeus', depth:'深層',
      origin:'恥骨体後面と隣接する内閉鎖筋の筋膜。', insertion:'肛門尾骨縫線・尾骨方向。内側の一部は会陰体や骨盤内臓器周囲にも付着する。',
      nerve:'肛門挙筋神経（主にS3〜S4）。陰部神経の枝などが加わることがある。',
      action:'骨盤内臓器を支え、腹圧が上がるときの尿の保持や骨盤底の開口部の調節に関わる。',
      landmark:'肛門挙筋のうち恥骨から後内側へ向かう部分。恥骨直腸筋と腸骨尾骨筋の間に広がる。筋束の境界は人によって異なる。',
      fascia:'内側に膣壁や前立腺の支持に関わる筋束を含む。骨盤内臓器との結びつきから、恥骨内臓筋として記載される部分もある。',
      trigger:'慢性骨盤痛の女性で、恥骨直腸筋と併せて恥骨の上や尿道周囲に関連痛が報告される。頻尿や排尿痛は尿路感染でも起こり、筋の所見だけでは判断できない。',
      care:'会陰部や体腔内を施術の対象にしない。腰痛とともに新たな会陰部のしびれ、尿が出ない、排尿を制御できないなどの症状があれば、直ちに救急受診する。',
      refs:[pelvic,floor,pelvicPain,urinary,cauda]
    },
    {
      id:'iliococcygeus', region:'core', name:'腸骨尾骨筋', kana:'ちょうこつびこつきん', en:'Iliococcygeus', depth:'深層',
      origin:'肛門挙筋腱弓と坐骨棘付近。', insertion:'肛門尾骨縫線と尾骨。',
      nerve:'主に肛門挙筋神経（S3〜S4）。',
      action:'骨盤底の後部を支え、左右の筋が協調して骨盤内臓器の荷重を受ける。',
      landmark:'肛門挙筋の後外側を占める薄い板状の筋。名称から腸骨稜を連想しやすいが、実際の起始は骨盤内側壁に沿う腱弓が中心。',
      fascia:'内閉鎖筋を覆う閉鎖筋膜の一部が厚くなり、肛門挙筋腱弓をつくる。ここから走る左右の線維は正中の縫線に集まる。',
      trigger:'慢性骨盤痛の女性では仙尾部や直腸の奥、会陰部に痛みが響く例がある。尾骨筋に関連する痛みと範囲が重なり、座位の痛みだけで区別できない。',
      care:'殿部の深押しで骨盤底の筋を探さない。骨盤の奥の痛みや排便時の痛みが続く場合は、骨盤底を専門とする医療機関に相談する。',
      refs:[pelvic,floor,pelvicPain]
    },
    {
      id:'coccygeus', region:'core', name:'尾骨筋', kana:'びこつきん', en:'Coccygeus', depth:'深層',
      origin:'坐骨棘。', insertion:'仙骨下部と尾骨上部の前外側面。',
      nerve:'下位仙骨神経の前枝（S4〜S5とする記載とS3〜S4とする記載がある）。',
      action:'肛門挙筋とともに骨盤隔膜をつくり、後方から骨盤内の構造を支える。',
      landmark:'別名は坐骨尾骨筋。梨状筋の下方、腸骨尾骨筋の後上方にあり、坐骨棘から仙骨・尾骨へ扇状に広がる。',
      fascia:'仙棘靱帯の骨盤側に重なり、一部が靱帯と連続する。尾骨の先端より上方で骨盤の奥に広がる。',
      trigger:'仙骨下部から尾骨周囲や殿部に響き、座位でつらい例が記載される。転倒後の尾骨痛や骨自体の圧痛と混同しない。',
      care:'尾骨への直接圧や体腔内の操作は避ける。転倒後に強い痛みが続く場合は整形外科へ。新たな会陰部の感覚低下や排泄障害を伴う腰痛は直ちに救急受診する。',
      refs:[coccyx,floor,pelvicPain,cauda]
    }
  ]);

  window.sources.push(...[
    {url:rash,title:'Shingles',publisher:'NHS'},
    {url:diaphragm,title:'Anatomy, Thorax: Diaphragm',publisher:'StatPearls'},
    {url:intercostalPlane,title:'Pecto-Intercostal Fascial Plane Block – Anatomy and Physiology',publisher:'StatPearls'},
    {url:abdominalPlane,title:'Rectus sheath catheter analgesia for patients undergoing laparotomy – Anatomy',publisher:'BJA Education'},
    {url:thorax,title:'Anatomy, Thorax, Muscles',publisher:'StatPearls'},
    {url:ribTable,title:'Anatomy Tables – Muscles of the Thorax',publisher},
    {url:breath,title:'Respiratory function of the rib cage muscles',publisher:'European Respiratory Journal'},
    {url:ribLift,title:'Levatores costarum muscles',publisher:'Kenhub'},
    {url:pec,title:'Pectoralis major muscle',publisher:'Kenhub'},
    {url:pecPain,title:'Efficacy of trigger point injection therapy in noncardiac chest pain',publisher:'Turkish Journal of Physical Medicine and Rehabilitation'},
    {url:chestPain,title:'Musculoskeletal chest wall pain',publisher:'Royal Australian College of General Practitioners'},
    {url:shoulder,title:'Interventions to reduce shoulder pain following gynaecological laparoscopic procedures',publisher:'Cochrane'},
    {url:emergency,title:'救急車を上手に使いましょう（成人の救急症状は4頁）',publisher:'総務省消防庁'},
    {url:abs,title:'Anatomy Tables – Muscles of the Abdomen',publisher},
    {url:side,title:'Lateral abdominal muscles',publisher:'Kenhub'},
    {url:sheath,title:'Anatomy, Abdomen and Pelvis: Linea Semilunaris',publisher:'StatPearls'},
    {url:absPain,title:'Abdominal Wall Pain: Clinical Evaluation, Differential Diagnosis, and Treatment',publisher:'American Family Physician'},
    {url:ql,title:'Anatomy, Abdomen and Pelvis, Quadratus Lumborum',publisher:'StatPearls'},
    {url:qlPain,title:'Prevalence of Myofascial Trigger Points in Patients with Radiating and Non-Radiating Low Back Pain: A Systematic Review',publisher:'Biomedicines'},
    {url:urinary,title:'Urinary tract infections (UTIs)',publisher:'NHS'},
    {url:pelvic,title:'Anatomy, Abdomen and Pelvis: Levator Ani Muscle',publisher:'StatPearls'},
    {url:floor,title:'Anatomy Tables – Pelvic Neurovasculature',publisher},
    {url:coccyx,title:'Coccygeus Muscle',publisher:'Elsevier · Complete Anatomy'},
    {url:pelvicPain,title:'Recognizing Myofascial Pelvic Pain in the Female Patient with Chronic Pelvic Pain',publisher:'Journal of Obstetric, Gynecologic & Neonatal Nursing'},
    {url:cauda,title:'Back pain – Cauda equina syndrome',publisher:'Cambridge University Hospitals NHS Foundation Trust'}
  ]);
})();

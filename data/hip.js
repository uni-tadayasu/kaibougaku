(() => {
  const pmc = id => 'https://pmc.ncbi.nlm.nih.gov/articles/PMC' + id + '/';
  const pubmed = id => 'https://pubmed.ncbi.nlm.nih.gov/' + id + '/';
  const book = id => 'https://www.ncbi.nlm.nih.gov/books/NBK' + id + '/';
  const ncbi = 'StatPearls / NCBI Bookshelf';
  const sources = [];
  function source(url, title, publisher) {
    sources.push({url, title, publisher});
    return url;
  }
  const limb = source('https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/muscle-tables/muscles-of-the-lower-limb/', 'Muscles of the Lower Limb', 'University of Arkansas for Medical Sciences');
  const lata = source('https://teachmeanatomy.info/lower-limb/muscles/fascia-lata/', 'The Fascia Lata', 'TeachMeAnatomy');
  const hip = source(book(526019), 'Anatomy, Bony Pelvis and Lower Limb, Hip', ncbi);
  const hipMRI = source(pmc(7571513), 'Magnetic resonance imaging of the hip: anatomy and pathology', 'Polish Journal of Radiology');
  const gait = source(pmc(8153502), 'Temporal and spatial relationship between gluteal muscle Surface EMG activity and the vertical component of the ground reaction force during walking', 'PubMed Central');
  const gluteal = source(pmc(8584656), 'Amplified Vasodilatation within the Referred Pain Zone of Trigger Points Is Characteristic of Gluteal Syndrome—A Type of Nociplastic Pain Mimicking Sciatica', 'Journal of Clinical Medicine');
  const differential = source(pmc(11998970), 'Musculoskeletal mimics of lumbosacral radiculopathy', 'Muscle & Nerve');
  const trochanter = source(pmc(10234389), 'The 2022 International Society for Hip Preservation (ISHA) physiotherapy agreement on assessment and treatment of greater trochanteric pain syndrome (GTPS): an international consensus statement', 'Journal of Hip Preservation Surgery');
  const ischium = source(pmc(9818255), 'Ischiofemoral Impingement Syndrome: Clinical and Imaging/Guidance Issues with Special Focus on Ultrasonography', 'Diagnostics');
  const obturator = source(pmc(9504638), 'Acute Obturator Externus Injury in Professional Soccer Players: A Case Series', 'PubMed Central');
  const iliopsoas = source(book(531508), 'Anatomy, Bony Pelvis and Lower Limb: Iliopsoas Muscle', ncbi);
  const groin = source(pmc(4484366), 'Doha agreement meeting on terminology and definitions in groin pain in athletes', 'British Journal of Sports Medicine');
  const triangle = source(book(541140), 'Anatomy, Abdomen and Pelvis: Femoral Triangle', ncbi);
  const medial = source(book(534775), 'Anatomy, Bony Pelvis and Lower Limb: Medial Thigh Muscles', ncbi);
  const posterior = source(book(542215), 'Anatomy, Bony Pelvis and Lower Limb: Posterior Thigh Muscles', ncbi);
  const quad = source(book(513334), 'Anatomy, Bony Pelvis and Lower Limb: Thigh Quadriceps Muscle', ncbi);
  const extensor = source(pubmed(19690926), 'Clinical anatomy of the quadriceps femoris and extensor apparatus of the knee', 'Clinical Orthopaedics and Related Research');
  const knee = source(pubmed(31987560), 'The prevalence of myofascial trigger points in hip and thigh areas in anterior knee pain patients', 'Journal of Bodywork and Movement Therapies');
  const contusion = source(pmc(2941577), 'Diagnosis and management of quadriceps strains and contusions', 'Current Reviews in Musculoskeletal Medicine');
  const articular = source(pmc(6133144), 'The Anatomy of the Articularis Genus Muscle and Its Relation to the Extensor Apparatus of the Knee', 'JBJS Open Access');
  const pes = source(pubmed(31361527), 'Pes Anserinus: Anatomy and Pathology of Native and Harvested Tendons', 'PubMed');
  const tendon = source(pmc(3445062), 'Semimembranosus Tendinopathy', 'Sports Health');
  const opl = source(pubmed(22675636), 'The “oblique popliteal ligament”: a macro- and microanalysis to determine if it is a ligament or a tendon', 'Anatomy Research International');
  const acute = source('https://www.nhs.uk/conditions/septic-arthritis/', 'Septic arthritis', 'NHS');
  const footdrop = source('https://www.nhs.uk/conditions/foot-drop/', 'Foot drop', 'NHS');

  const fibular = source(pmc(10668932), 'The role of high-resolution ultrasound and MRI in the evaluation of peripheral nerves in the lower extremity', 'PubMed Central');
  const adductor = source(pmc(10569248), 'Current Clinical Concepts: Exercise and Load Management of Adductor Strains, Adductor Ruptures, and Long-Standing Adductor-Related Groin Pain', 'Journal of Athletic Training');
  const pesLayers = source(pmc(4076419), 'Pes anserinus and anserine bursa: anatomical study', 'Anatomy & Cell Biology');
  const sacrum = source('https://teachmeanatomy.info/pelvis/bones/sacrum/', 'The Sacrum', 'TeachMeAnatomy');

  window.atlas.push(...[
    {
      id:'gluteus-maximus', region:'hip', name:'大殿筋', kana:'だいでんきん', en:'Gluteus maximus', depth:'浅層',
      origin:'腸骨の後殿筋線より後方、仙骨・尾骨の背面、仙結節靱帯など',
      insertion:'主に腸脛靱帯。下部の深い線維は大腿骨の殿筋粗面',
      nerve:'下殿神経（L5〜S2）',
      action:'股関節を伸展・外旋する。低い椅子から立つときや階段を上るときに、前に傾いた体幹を起こす。',
      landmark:'仙骨の外側から大転子の後方へ、厚い筋束が斜め下に走る。座面に当たる坐骨結節は、筋腹よりも硬い骨性の目印。',
      fascia:'腸脛靱帯の後方に線維を送り、大腿筋膜張筋とともに大腿外側の筋膜を張る。大転子との間には滑液包がある。',
      trigger:'筋腹の圧痛に伴って殿部の別の場所に痛みを感じる例がある。座ると坐骨付近に痛みが集中する場合は、ハムストリングスの起始腱や滑液包も候補に入る。',
      care:'殿部に触れる範囲は事前に本人と確認する。脚に走る電撃痛やしびれが出たら刺激を中止する。',
      refs:[limb,lata,gluteal,differential]
    },
    {
      id:'gluteus-medius', region:'hip', name:'中殿筋', kana:'ちゅうでんきん', en:'Gluteus medius', depth:'中間層',
      origin:'腸骨外面の前殿筋線と後殿筋線の間、殿筋腱膜',
      insertion:'大腿骨大転子の外側面と後上面',
      nerve:'上殿神経（L4〜S1）',
      action:'股関節を外転し、前部線維は内旋を助ける。片脚で立つ間、支持側の中殿筋が反対側の骨盤の落ち込みを抑える。',
      landmark:'腸骨稜と大転子の間を扇状に占める。後部は大殿筋に隠れ、前方では大腿筋膜張筋と接する。',
      fascia:'殿筋腱膜から大転子へ筋束が集まる。外側の腱と後上方の腱は大転子の別の面に付く。',
      trigger:'殿部内に広がる関連痛が報告されている。痛い側を下にして寝るとつらく、大転子上に圧痛が集中する場合は、殿筋腱を含む大転子部痛症候群にも注意する。',
      care:'横向きで大転子が圧迫される姿勢を避ける。筋腹の圧痛と、骨の張り出しに重なる腱付着部の痛みを区別する。',
      refs:[limb,hipMRI,gait,gluteal,trochanter]
    },
    {
      id:'gluteus-minimus', region:'hip', name:'小殿筋', kana:'しょうでんきん', en:'Gluteus minimus', depth:'深層',
      origin:'腸骨外面の前殿筋線と下殿筋線の間',
      insertion:'大腿骨大転子の前面、股関節包の前上部',
      nerve:'上殿神経（L4〜S1）',
      action:'股関節の外転・内旋に働き、中殿筋とともに片脚支持時の骨盤を支える。',
      landmark:'中殿筋の深部に広がる。大転子前面の付着部には中殿筋の腱が近く、体表から両筋を分けて触れるのは難しい。',
      fascia:'腱の深面は股関節包とつながる。小殿筋腱と大転子の間には小殿筋下滑液包がある。',
      trigger:'小殿筋のトリガーポイントを調べた研究では、大腿から下腿に及ぶ坐骨神経痛に似た関連痛が報告された。痛みの範囲には個人差がある。',
      care:'足先の感覚低下や筋力低下があれば神経の評価を優先する。症状を再現する目的で中殿筋越しに強い力を加えない。',
      refs:[limb,hipMRI,gluteal,differential]
    },
    {
      id:'tensor-fasciae-latae', region:'hip', name:'大腿筋膜張筋', kana:'だいたいきんまくちょうきん', en:'Tensor fasciae latae', depth:'浅層',
      origin:'上前腸骨棘とその後方の腸骨稜前部',
      insertion:'腸脛靱帯の前部。腸脛靱帯は脛骨外側顆のガーディ結節へ続く',
      nerve:'上殿神経（L4〜S1）',
      action:'股関節を屈曲・外転・内旋する。腸脛靱帯を張り、片脚に体重を移すときに膝の外側を支える。',
      landmark:'上前腸骨棘のすぐ外下方に短い筋腹がある。縫工筋はここから内下方に向かい、大腿筋膜張筋は外側を下る。',
      fascia:'腸脛靱帯は大腿筋膜の外側が縦に厚くなった部分で、近位では筋腹を包み、深部で外側筋間中隔につながる。',
      trigger:'大腿の付け根前外側にある筋腹の圧痛と、走行中に膝の外側で生じる腸脛靱帯周辺の痛みは、離れた場所にある。両者が一緒に起きても関連痛とは限らない。',
      care:'上前腸骨棘の近くには外側大腿皮神経が通る。太ももの外側に焼けるような痛みや感覚の鈍さが出たら圧迫をやめる。',
      refs:[lata,hip,differential]
    },
    {
      id:'piriformis', region:'hip', name:'梨状筋', kana:'りじょうきん', en:'Piriformis', depth:'深層',
      origin:'主に仙骨前面の第2〜4前仙骨孔周辺',
      insertion:'大腿骨大転子の上縁',
      nerve:'梨状筋神経（主にS1〜S2）',
      action:'股関節が伸びた位置では外旋し、曲げた位置では外転を助ける。',
      landmark:'骨盤内から大坐骨孔を抜け、大殿筋の奥で大転子へ向かう。深層外旋六筋の中では最も上に位置する。',
      fascia:'梨状筋の下縁と上双子筋との間を坐骨神経が通ることが多い。神経の一部が筋を貫くなどの走行変異もある。',
      trigger:'座位で増える殿部痛や大腿後面に走る痛みには、深殿部での坐骨神経の刺激や腰仙部の神経根病変も関わりうる。殿部の圧痛だけでは梨状筋症候群を確定できない。',
      care:'神経の走行には個人差がある。強く押して脚に響かせる行為は避け、進行する脱力があれば速やかに医療機関へ。',
      refs:[limb,hip,sacrum,differential]
    },
    {
      id:'gemellus-superior', region:'hip', name:'上双子筋', kana:'じょうそうしきん', en:'Superior gemellus', depth:'深層',
      origin:'坐骨棘の外面',
      insertion:'内閉鎖筋腱と合流し、大腿骨大転子の内側面へ',
      nerve:'内閉鎖筋神経（L5〜S2）',
      action:'内閉鎖筋と協調して股関節を外旋する。股関節を曲げた姿勢では外転にも関わる。',
      landmark:'梨状筋のすぐ下、内閉鎖筋腱の上縁に沿う短い筋。大殿筋に覆われる。',
      fascia:'上下の双子筋が内閉鎖筋腱を上下から挟む。三つの筋が共通の腱を介して大転子に力を伝える。',
      trigger:'大転子の後方に痛みがある場合、隣り合う三つの筋と坐骨神経が同じ範囲に重なる。圧痛の位置から上双子筋単独の痛みと判断するのは難しい。',
      care:'大転子の後方から坐骨棘に向けて押し込まない。坐骨神経がこの筋群のすぐ表層を通る。',
      refs:[limb,hip,differential]
    },
    {
      id:'obturator-internus', region:'hip', name:'内閉鎖筋', kana:'ないへいさきん', en:'Obturator internus', depth:'深層',
      origin:'閉鎖膜の骨盤内面と閉鎖孔を囲む骨の内面',
      insertion:'大腿骨大転子の内側面、転子窩の上方',
      nerve:'内閉鎖筋神経（L5〜S2）',
      action:'股関節を外旋する。股関節屈曲位では外転を助ける。',
      landmark:'筋腹は骨盤の側壁にあり、腱は小坐骨孔を通って殿部へ出る。大坐骨孔を通る梨状筋より下にある。',
      fascia:'小坐骨切痕で腱が外側へ向きを変え、両側の双子筋と合流する。殿部で見える部分は主に腱。',
      trigger:'股関節を内旋したときの殿部深部痛は、双子筋・内閉鎖筋の複合体と坐骨神経が関わる場合もある。骨盤内の筋腹まで体表の圧痛から推定することはできない。',
      care:'骨盤内や会陰部の症状があれば専門的な評価を勧める。リラクゼーションで体腔内に触れることはしない。',
      refs:[limb,hip,differential]
    },
    {
      id:'gemellus-inferior', region:'hip', name:'下双子筋', kana:'かそうしきん', en:'Inferior gemellus', depth:'深層',
      origin:'坐骨結節の上部',
      insertion:'内閉鎖筋腱と合流し、大腿骨大転子の内側面へ',
      nerve:'大腿方形筋神経（L4〜S1）',
      action:'股関節を外旋し、屈曲位での外転を助ける。',
      landmark:'内閉鎖筋腱の下縁と大腿方形筋の上縁の間を外側へ走る。',
      fascia:'上双子筋と停止腱を共有するが、支配神経は隣の大腿方形筋と共通する。後方には坐骨神経が重なる。',
      trigger:'坐骨結節近くの圧痛は、近接するハムストリングス起始部の痛みと紛らわしい。座位での痛みや膝を曲げるときの症状を併せて捉える。',
      care:'座るだけで強く痛むときは、坐骨周囲の滑液包や腱の評価を優先し、坐骨結節の周囲に持続圧をかけない。',
      refs:[limb,hip,differential]
    },
    {
      id:'quadratus-femoris', region:'hip', name:'大腿方形筋', kana:'だいたいほうけいきん', en:'Quadratus femoris', depth:'深層',
      origin:'坐骨結節の外側縁',
      insertion:'大腿骨転子間稜の方形結節とその下方',
      nerve:'大腿方形筋神経（L4〜S1）',
      action:'股関節を外旋する。坐骨から大腿骨の後面を横に引く。',
      landmark:'下双子筋の下、大内転筋の上にある幅の広い筋。坐骨と小転子の間を横切り、大腿骨後面に付く。',
      fascia:'大殿筋の深部で坐骨神経の前方に位置する。上下の双子筋とは別に、転子間稜に直接付く。',
      trigger:'大股で歩くと殿部の奥から大腿後面にかけて痛む場合、坐骨と小転子の間でこの筋が圧迫される坐骨大腿インピンジメントも候補になる。',
      care:'症状が出る歩幅や股関節を後方へ伸ばす動きを無理に繰り返さない。しびれがあれば坐骨神経の関与を考える。',
      refs:[limb,hip,differential,ischium]
    },
    {
      id:'obturator-externus', region:'hip', name:'外閉鎖筋', kana:'がいへいさきん', en:'Obturator externus', depth:'深層',
      origin:'閉鎖膜の外面と閉鎖孔周囲の恥骨・坐骨',
      insertion:'大腿骨の転子窩',
      nerve:'閉鎖神経後枝（主にL3〜L4）',
      action:'股関節を外旋する。屈曲位では内転も助ける。',
      landmark:'内転筋群の深部で閉鎖膜の骨盤外側を覆う。腱が大腿骨頸部の下をくぐり、後外側の転子窩へ向かう。',
      fascia:'内閉鎖筋とは閉鎖膜を挟んだ位置関係にある。双子筋との共同腱には加わらず、独自の腱で停止する。',
      trigger:'競技中に股関節をひねった後、鼠径部にぼんやりした痛みが出た外閉鎖筋損傷の報告がある。表面の圧痛が乏しくても深部の損傷は否定できない。',
      care:'急な方向転換後の鼠径部痛を内転筋のこりと決めつけない。歩きにくいほどの痛みがあれば施術を見合わせる。',
      refs:[limb,hip,obturator]
    },
    {
      id:'psoas-major', region:'hip', name:'大腰筋', kana:'だいようきん', en:'Psoas major', depth:'深層',
      origin:'第12胸椎〜第5腰椎の椎体側面と椎間板、腰椎の横突起',
      insertion:'腸骨筋とともに腸腰筋腱を介し、大腿骨小転子へ',
      nerve:'腰神経前枝からの筋枝（主にL1〜L3）',
      action:'腸腰筋の一部として股関節を屈曲する。大腿を固定すると体幹の屈曲や同じ側への側屈を助ける。',
      landmark:'腰椎の左右を下行する後腹膜の筋。鼠径靱帯の下を通り、股関節の前を越えて小転子へ向かう。',
      fascia:'大腰筋を包む筋膜は腸骨筋膜に続く。腰神経叢が筋内やその近くを通り、前方には腹部臓器がある。',
      trigger:'脚を持ち上げると鼠径部が痛む場合、腸腰筋腱や周囲の滑液包も関わりうる。腰と鼠径部に同時に痛みが出ても、筋の関連痛だけでは説明できない。',
      care:'腹壁越しの深い圧迫を避ける。発熱を伴う腰痛や股関節痛は腸腰筋膿瘍などでも起こるため、施術せず速やかに受診を勧める。',
      refs:[iliopsoas,limb,groin]
    },
    {
      id:'iliacus', region:'hip', name:'腸骨筋', kana:'ちょうこつきん', en:'Iliacus', depth:'深層',
      origin:'腸骨窩の上部約3分の2、腸骨稜内側、仙骨翼の一部',
      insertion:'大腰筋腱に合流して大腿骨小転子へ。一部は小転子のすぐ下に付く',
      nerve:'大腿神経（主にL2〜L3）',
      action:'大腰筋と合わせて腸腰筋を構成し、歩行で脚を前へ振り出すときに股関節を曲げる。',
      landmark:'腸骨の内側のくぼみを満たす扇状の筋。大腰筋の外側にあり、両筋の間を大腿神経が下る。',
      fascia:'腸骨筋膜が筋の前面を覆う。股関節前面では腸腰筋腱と関節包の間に腸恥滑液包がある。',
      trigger:'股関節前面の圧痛と、脚の曲げ伸ばしで出る痛みを伴う弾発感には、腸腰筋腱の滑走が関係することがある。腸骨筋と大腰筋の痛みを体表から分けるのは難しい。',
      care:'大腿三角には大腿神経や大腿動静脈が通る。鼠径部への深圧を避け、人工股関節置換後に生じた新しい痛みは主治医への相談を勧める。',
      refs:[iliopsoas,triangle,groin]
    },
    {
      id:'psoas-minor', region:'hip', name:'小腰筋', kana:'しょうようきん', en:'Psoas minor', depth:'深層',
      origin:'第12胸椎・第1腰椎の椎体側面とその間の椎間板',
      insertion:'腸恥隆起や恥骨櫛付近、腸骨筋膜',
      nerve:'主に第1腰神経前枝（L1）',
      action:'体幹の屈曲をわずかに助け、腸骨筋膜を張る。大腰筋と違って股関節をまたがない。',
      landmark:'大腰筋前面に沿う細い筋で、短い筋腹から長い腱へ移る。片側または両側で生来欠けることもある。',
      fascia:'遠位の腱が腸骨筋膜と合流して骨盤の縁に付く。大腰筋のように大腿骨まで届かない。',
      trigger:'下腹部の圧痛だけでこの小さな筋の有無やトリガーポイントは判定できない。大腰筋と異なり、股関節だけを曲げる動作との直接の結びつきも弱い。',
      care:'下腹部痛の原因には臓器やヘルニアも含まれる。新たに生じた痛みや膨らみを押し込まない。',
      refs:[iliopsoas,hip,lata]
    },
    {
      id:'rectus-femoris', region:'thigh', name:'大腿直筋', kana:'だいたいちょっきん', en:'Rectus femoris', depth:'浅層',
      origin:'直頭は下前腸骨棘、反回頭は寛骨臼上縁付近',
      insertion:'大腿四頭筋腱を介して膝蓋骨底へ。さらに膝蓋靱帯を介して脛骨粗面へ',
      nerve:'大腿神経（L2〜L4）',
      action:'膝を伸ばし、股関節を曲げる。大腿四頭筋のうち、股関節と膝関節の両方をまたぐのはこの筋だけ。',
      landmark:'太ももの前面中央を縦に走る。内外の広筋に挟まれ、真下には中間広筋がある。',
      fascia:'近位の二つの腱から筋腹が広がり、遠位では大腿四頭筋腱の浅い層をつくる。腱の重なりには個人差がある。',
      trigger:'膝前面痛のある人を調べた横断研究で、大腿直筋の付け根に近い部分にトリガーポイントが多くみられた。膝の痛みが先に生じた可能性も残る。',
      care:'ボールを蹴った瞬間の鋭い痛みや、その後の内出血は筋・腱損傷を疑う手がかり。急性期の揉みほぐしは控える。',
      refs:[limb,extensor,knee,contusion]
    },
    {
      id:'vastus-lateralis', region:'thigh', name:'外側広筋', kana:'がいそくこうきん', en:'Vastus lateralis', depth:'浅層',
      origin:'大腿骨大転子、殿筋粗面外側、粗線外側唇、外側筋間中隔など',
      insertion:'大腿四頭筋腱を介して膝蓋骨の上外側へ。膝蓋靱帯を介して脛骨粗面へ',
      nerve:'大腿神経（L2〜L4）',
      action:'膝を伸ばす。階段を下りる際は、他の広筋とともに伸ばされながら力を出し、膝が急に曲がるのを防ぐ。',
      landmark:'大腿直筋の外側に広いふくらみをつくる。さらに外側では腸脛靱帯の下に筋腹が続く。',
      fascia:'外側筋間中隔を挟んで大腿二頭筋と隣り合う。遠位の腱膜は外側膝蓋支帯に線維を送る。',
      trigger:'膝前面痛と、外側広筋の中央部・膝寄りで調べたトリガーポイントとの関連が報告された。大腿外側の帯状の硬さには腸脛靱帯自体の硬さも含まれる。',
      care:'打撲後の腫れや曲げにくさがある部位には、ローラーや肘で強い圧を加えない。筋内の血腫にも注意する。',
      refs:[quad,lata,extensor,knee,contusion]
    },
    {
      id:'vastus-medialis', region:'thigh', name:'内側広筋', kana:'ないそくこうきん', en:'Vastus medialis', depth:'浅層',
      origin:'大腿骨転子間線の下部、粗線内側唇、内側顆上線、内側筋間中隔など',
      insertion:'大腿四頭筋腱を介して膝蓋骨の上内側へ。膝蓋靱帯を介して脛骨粗面へ',
      nerve:'大腿神経（L2〜L4）',
      action:'膝を伸ばし、膝蓋骨を内側から支える。膝に近い線維ほど横に近い角度で膝蓋骨に向かう。',
      landmark:'膝を伸ばしたとき、膝蓋骨の上内側にしずく形のふくらみが現れる。大腿の中央では後内側に縫工筋が走る。',
      fascia:'遠位の腱膜は内側膝蓋支帯とつながる。筋の深部では中間広筋の腱膜と接し、内側の境界には内転筋管がある。',
      trigger:'膝前面痛のある群では、内側広筋の中央部・膝寄りで調べたトリガーポイントが対照群より多かった。痛みの強さから膝蓋骨の位置や筋力は推定できない。',
      care:'膝の内側からすねに広がるしびれは伏在神経の領域にも当たる。大腿内側の深い圧迫をやめ、症状の範囲を確認する。',
      refs:[quad,extensor,articular,medial,knee]
    },
    {
      id:'vastus-intermedius', region:'thigh', name:'中間広筋', kana:'ちゅうかんこうきん', en:'Vastus intermedius', depth:'深層',
      origin:'大腿骨体の前面と外側面の上部約3分の2',
      insertion:'大腿四頭筋腱の深層から膝蓋骨底へ。膝蓋靱帯を介して脛骨粗面へ',
      nerve:'大腿神経（L2〜L4）',
      action:'膝関節を伸展する。骨盤には付かないため、股関節の角度が変わっても筋の長さは直接変化しない。',
      landmark:'大腿直筋と大腿骨の間に位置する。内側広筋・外側広筋と連続するように大腿骨を前から包む。',
      fascia:'遠位の深い筋束は膝関節筋と連続することがある。大腿四頭筋腱の深層は膝蓋上嚢に近い。',
      trigger:'前ももの奥に感じる痛みには、大腿直筋を含む複数の筋が重なる。打撲後に膝を曲げると強く痛む場合は、骨との間で生じた深部の挫傷も考える。',
      care:'打撲後に硬いしこりが残り、日を追って膝が曲がりにくくなる場合は骨化性筋炎などの評価を勧める。',
      refs:[quad,extensor,articular,contusion]
    },
    {
      id:'articularis-genus', region:'thigh', name:'膝関節筋', kana:'しつかんせつきん', en:'Articularis genus', depth:'深層',
      origin:'大腿骨遠位の前面と前外側面、一部は中間広筋の深層',
      insertion:'膝蓋上嚢の壁と膝関節包',
      nerve:'大腿神経の筋枝。中間広筋内側部や内側広筋と共通の枝から分かれる',
      action:'膝を伸ばすときに膝蓋上嚢を上方へ引き、関節内への巻き込みを防ぐと考えられている。',
      landmark:'膝蓋骨の上方で、中間広筋のさらに深部にある小さな筋束の集まり。体表から単独で触れることは難しい。',
      fascia:'近位では中間広筋との間に明瞭な筋膜の境界がない。遠位では複数の層に分かれ、膝蓋上嚢の異なる高さに付く。',
      trigger:'膝蓋骨の上が張る感覚には関節液の貯留も関わりうる。膝蓋上嚢のふくらみを、深部の筋にできた硬結と誤認しない。',
      care:'急に膝が赤く腫れ、熱を持ったり強く痛んだりするときは感染なども考え、発熱の有無にかかわらず直ちに受診を勧める。',
      refs:[limb,articular,acute]
    },
    {
      id:'sartorius', region:'thigh', name:'縫工筋', kana:'ほうこうきん', en:'Sartorius', depth:'浅層',
      origin:'上前腸骨棘',
      insertion:'脛骨近位の前内側面。薄筋・半腱様筋と鵞足を形成する',
      nerve:'大腿神経（L2〜L3）',
      action:'股関節を屈曲・外転・外旋し、膝を曲げる。あぐらをかくときにこれらの動きが組み合わさる。',
      landmark:'大腿前面を外上方から内下方へ斜めに横切る細長い筋。上部は大腿三角の外側縁となる。',
      fascia:'大腿中央では内転筋管の屋根を覆う。膝の内側では幅広い腱になり、鵞足の浅い層をつくることが多い。',
      trigger:'膝の内側で関節の隙間より少し下に圧痛がある場合は、鵞足の三つの腱とその下の滑液包が近接する。縫工筋だけの関連痛と決めつけず、痛みの高さを記録する。',
      care:'内転筋管には大腿動静脈や伏在神経が通る。筋の裏へ指を押し込んだり、深く圧迫し続けたりしない。',
      refs:[limb,medial,pes,pesLayers]
    },
    {
      id:'pectineus', region:'thigh', name:'恥骨筋', kana:'ちこつきん', en:'Pectineus', depth:'中間層',
      origin:'恥骨上枝の恥骨櫛付近',
      insertion:'大腿骨の恥骨筋線。小転子から粗線上部へ向かう部分',
      nerve:'主に大腿神経（L2〜L3）。閉鎖神経からも枝を受けることがある',
      action:'股関節を曲げ、脚を体の中心へ引き寄せる。股関節屈筋と内転筋の両方の働きを持つ。',
      landmark:'腸腰筋の内側、長内転筋の外側に位置する。鼠径靱帯の下で大腿三角の床の一部をつくる。',
      fascia:'大腿筋膜が大腿三角の屋根をなし、大腿の太い血管は恥骨筋よりも浅い層を走る。',
      trigger:'脚を上げる動きでも閉じる動きでも鼠径部が痛む場合、腸腰筋や他の内転筋と症状が重なる。深い圧痛を手がかりに恥骨筋を特定することは難しい。',
      care:'鼠径部に脈を打つしこりや、新たな膨らみがあるときは触れずに受診を勧める。大腿三角に深圧を加えない。',
      refs:[limb,triangle,groin,lata]
    },
    {
      id:'adductor-longus', region:'thigh', name:'長内転筋', kana:'ちょうないてんきん', en:'Adductor longus', depth:'浅層',
      origin:'恥骨体の前面、恥骨稜の下方',
      insertion:'大腿骨粗線の中部約3分の1、内側唇付近',
      nerve:'閉鎖神経前枝（L2〜L4）',
      action:'股関節を内転し、伸びた位置から曲げ始める動きも助ける。方向転換では外へ開く脚を制動する。',
      landmark:'太ももの内側で起始腱から扇状に広がり、短内転筋を覆う。上部の外側縁は大腿三角の内側の境界。',
      fascia:'恥骨付近では腱の表層線維が恥骨結合の前面に広がり、腹直筋や外腹斜筋の腱膜とつながる。',
      trigger:'スポーツ現場で内転筋関連の鼠径部痛を分類する際は、内転筋の圧痛と、抵抗に逆らって脚を閉じるときの同じ部位の痛みを組み合わせる。圧痛だけでは分類できない。',
      care:'内ももに触れる場合は範囲を明確にして同意を得る。受傷直後の強い痛みや皮下出血があれば、筋腱損傷の評価を優先する。',
      refs:[medial,hip,groin,adductor]
    },
    {
      id:'adductor-brevis', region:'thigh', name:'短内転筋', kana:'たんないてんきん', en:'Adductor brevis', depth:'中間層',
      origin:'恥骨体と恥骨下枝',
      insertion:'大腿骨の恥骨筋線と粗線上部',
      nerve:'主に閉鎖神経前枝（L2〜L4）。後枝からの支配を受けることもある',
      action:'股関節を内転し、屈曲を助ける。長内転筋よりも大腿骨の上方に付く。',
      landmark:'長内転筋と恥骨筋の奥、大内転筋の手前にある。短い扇形の筋腹は太ももの上部に収まる。',
      fascia:'閉鎖神経の前枝は主に長内転筋との間、後枝は大内転筋との間を走る。短内転筋が両枝を見分ける指標になる。',
      trigger:'太もも上部内側の痛みは、表層の長内転筋や恥骨筋の痛みと範囲が重なる。脚を閉じるときの痛みから短内転筋だけのトリガーポイントは特定できない。',
      care:'内ももにしびれや感覚の変化が出たら刺激を中止する。脚を内側に動かしにくい場合は閉鎖神経の関与も考える。',
      refs:[limb,hip,medial,groin]
    },
    {
      id:'adductor-magnus', region:'thigh', name:'大内転筋', kana:'だいないてんきん', en:'Adductor magnus', depth:'深層',
      origin:'内転筋部は恥骨下枝と坐骨枝、ハムストリング部は坐骨結節',
      insertion:'内転筋部は殿筋粗面・粗線・内側顆上線、ハムストリング部は大腿骨内転筋結節',
      nerve:'内転筋部は閉鎖神経後枝、ハムストリング部は坐骨神経の脛骨神経成分',
      action:'股関節を内転する。前方の線維は股関節屈曲を助け、坐骨結節に付く後方の線維は伸展に働く。',
      landmark:'太ももの内側から後面へ広がり、前方は長・短内転筋、後方はハムストリングスと接する。最上部の線維を小内転筋と呼ぶこともある。',
      fascia:'遠位で筋の付着部と腱の間に内転筋腱裂孔ができる。大腿動静脈はここを通って膝の裏に向かう。',
      trigger:'脚を閉じるときの内ももの痛みと、脚を後ろに引くときの坐骨付近の痛みは、異なる筋束の作用に重なる。坐骨部にはハムストリングスの起始腱も集まる。',
      care:'太もも下部の内側から膝裏にかけて深く押し込まない。深部には太い血管が走る。',
      refs:[limb,medial,differential]
    },
    {
      id:'gracilis', region:'thigh', name:'薄筋', kana:'はっきん', en:'Gracilis', depth:'浅層',
      origin:'恥骨体の下部と恥骨下枝',
      insertion:'脛骨近位の前内側面。縫工筋・半腱様筋とともに鵞足をつくる',
      nerve:'閉鎖神経前枝（主にL2〜L3）',
      action:'股関節を内転し、膝を曲げる。膝を曲げた位置では下腿の内旋を助ける。',
      landmark:'内転筋群の中で最も内側を細い帯状に下る。膝を越えて脛骨に付く点で、長・短・大内転筋と区別できる。',
      fascia:'膝の内側で細い腱になり、縫工筋腱の下で半腱様筋腱と並ぶ。伏在神経がこの近くから皮下へ出る。',
      trigger:'膝の角度で内ももの張りが変わる場合、二関節筋の薄筋も候補に入る。膝の内側下方の圧痛には、腱の下の鵞足滑液包も関係しうる。',
      care:'膝内側からすねに向かうピリピリした感覚があれば、伏在神経への刺激も考え、押圧を中止する。',
      refs:[limb,medial,pes,pesLayers]
    },
    {
      id:'biceps-femoris', region:'thigh', name:'大腿二頭筋', kana:'だいたいにとうきん', en:'Biceps femoris', depth:'浅層',
      origin:'長頭は坐骨結節。短頭は大腿骨粗線外側唇・外側顆上線と外側筋間中隔',
      insertion:'主に腓骨頭。一部は脛骨外側顆などへ広がる',
      nerve:'長頭は坐骨神経の脛骨神経成分、短頭は総腓骨神経成分',
      action:'両頭で膝を曲げ、曲げた膝で下腿を外旋する。股関節を伸ばすのは、坐骨から起こる長頭。',
      landmark:'外側ハムストリングスを構成する。長頭は浅層、短頭はその奥にあり、合流した腱は膝の裏の外側の縁をつくる。',
      fascia:'長頭は半腱様筋と起始腱を共有する。遠位の腱には総腓骨神経が近接し、神経は腓骨頸の外側を回り込む。',
      trigger:'大腿後面から膝裏へ広がる痛みはハムストリングスの損傷や腱障害でも起きる。短距離走で急に痛みが出た場合は、圧痛点を探す前に受傷時の状況を重視する。',
      care:'腓骨頭の周囲や膝裏を圧迫しない。足の甲のしびれや、つま先を持ち上げにくい症状があれば速やかに受診を勧める。',
      refs:[posterior,differential,fibular,footdrop]
    },
    {
      id:'semitendinosus', region:'thigh', name:'半腱様筋', kana:'はんけんようきん', en:'Semitendinosus', depth:'浅層',
      origin:'坐骨結節。大腿二頭筋長頭と共同腱をつくる',
      insertion:'脛骨近位の前内側面。鵞足の一部',
      nerve:'坐骨神経の脛骨神経成分（L5〜S2）',
      action:'股関節を伸ばし、膝を曲げる。膝を曲げた位置で下腿を内旋する。',
      landmark:'内側ハムストリングスの浅い側にある。太ももの後内側から膝内側にかけて、長く細い腱に移る。',
      fascia:'遠位腱は半膜様筋よりも前方へ回り、薄筋腱とともに縫工筋腱の深部で脛骨に付く。',
      trigger:'座ると坐骨付近から太もも裏が痛む場合は起始腱、膝の内側やや下が痛む場合は鵞足が近い。痛みがどちらに集中するかで、隣接する組織も変わる。',
      care:'急な痛みの後に広い内出血や膝を曲げる力の低下がある場合は筋腱損傷の可能性があり、強いストレッチや揉みほぐしを避ける。',
      refs:[posterior,pesLayers,pes,differential]
    },
    {
      id:'semimembranosus', region:'thigh', name:'半膜様筋', kana:'はんまくようきん', en:'Semimembranosus', depth:'深層',
      origin:'坐骨結節の上外側部',
      insertion:'主に脛骨内側顆の後面。一部は斜膝窩靱帯へ続く',
      nerve:'坐骨神経の脛骨神経成分（L5〜S2）',
      action:'股関節を伸ばし、膝を曲げる。膝を曲げたときに下腿を内旋し、膝の後内側を支える。',
      landmark:'半腱様筋より深部に位置し、近位に幅の広い膜状の腱を持つ。遠位では膝の後内側に達し、鵞足には加わらない。',
      fascia:'停止腱は複数に分かれる。後上方へ反転する線維は斜膝窩靱帯に続き、膝関節包の後面を補強する。',
      trigger:'膝後内側の鈍い痛みと脛骨内側顆後方の圧痛は、半膜様筋の停止腱障害でもみられる。鵞足の痛みより後ろに位置し、内側半月板などの症状とも重なる。',
      care:'膝の裏のふくらみはベーカー嚢腫などでも生じる。しこりを筋の硬結とみなして揉まず、医療機関での評価を勧める。',
      refs:[posterior,tendon,opl]
    }
  ]);
  window.sources.push(...sources);
})();

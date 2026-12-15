// 膝窩から足趾まで。depth は体表からみた筋腹の相対的な深さ。
// 下腿の解剖学的な区画と、足底の第1〜4層は各項目の本文に記す。
(() => {
  const lower = 'https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/muscle-tables/muscles-of-the-lower-limb/';
  const posterior = 'https://www.ncbi.nlm.nih.gov/sites/books/NBK537340/?report=reader';
  const anterior = 'https://www.ncbi.nlm.nih.gov/sites/books/NBK539725/';
  const foot = 'https://www.ncbi.nlm.nih.gov/books/NBK539705/';
  const sole = 'https://teachmeanatomy.info/lower-limb/muscles/foot/';
  const pop = 'https://teachmeanatomy.info/lower-limb/areas/popliteal-fossa/';
  const nerve = 'https://www.ncbi.nlm.nih.gov/books/NBK537292/';
  const tunnel = 'https://www.ncbi.nlm.nih.gov/books/NBK513273/';
  const heel = 'https://pubmed.ncbi.nlm.nih.gov/30986304/';
  const plantar = 'https://pubmed.ncbi.nlm.nih.gov/33218537/';
  const ankle = 'https://pubmed.ncbi.nlm.nih.gov/27816210/';
  const leg = 'https://pubmed.ncbi.nlm.nih.gov/34048586/';
  const lateral = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13318266/';
  const tibialis = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13403479/';
  const groove = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1571151/';
  const windlass = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7893268/';
  const lam = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10319485/';
  const transverse = 'https://pubmed.ncbi.nlm.nih.gov/546271/';
  const ultrasound = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5024848/';
  const dvt = 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/';
  const acute = 'https://www.nhs.uk/conditions/compartment-syndrome/';
  const dorsum = 'https://www.nhs.uk/symptoms/foot-pain/pain-in-the-top-of-the-foot/';
  const achilles = 'https://jsoa.or.jp/content/images/2023/05/s09-1.pdf';
  const stress = 'https://jsoa.or.jp/content/images/2023/05/s08.pdf';
  const flat = 'https://www.joa.or.jp/public/sick/condition/adult_period_flatfoot.html';
  const chronic = 'https://www.joa.or.jp/public/sick/condition/chronic_problem_with_foot.html';
  const morton = 'https://www.joa.or.jp/public/sick/condition/morton_disease.html';
  const drop = 'https://www.joa.or.jp/public/sick/condition/peroneal_nerve_palsy.html';
  const sprain = 'https://www.joa.or.jp/public/sick/condition/sprain.html';

  window.atlas.push(...[
    {
      id:'gastrocnemius',region:'leg',name:'腓腹筋',kana:'ひふくきん',en:'Gastrocnemius',depth:'浅層',
      origin:'内側頭は大腿骨内側顆の上方、外側頭は大腿骨外側顆の後外側部。',
      insertion:'アキレス腱（踵骨腱）を介して踵骨隆起の後面。',
      nerve:'脛骨神経',
      action:'足関節を底屈し、膝の屈曲も助ける。膝を伸ばした姿勢で踵を上げるときに力を発揮する。',
      landmark:'ふくらはぎ上部の二つの膨らみ。内側頭は一般に外側頭より下まで続く。膝と足関節をまたぐ二関節筋。',
      fascia:'両頭は膝窩の下縁をつくる。筋腹の深面に広がる腱膜がヒラメ筋の腱膜と合流し、下腿三頭筋の力を踵に伝える。',
      trigger:'足底腱膜障害のある人を調べた横断研究で、患側の内側頭にトリガーポイントが多くみられた。無症状側にも所見があり、踵痛の原因とまではいえない。',
      care:'片脚だけの新たな腫れや痛みは深部静脈血栓症の可能性がある。揉まずに速やかに受診し、息苦しさや胸痛があれば119番へ。',
      refs:[lower,posterior,plantar,leg,dvt]
    },
    {
      id:'soleus',region:'leg',name:'ヒラメ筋',kana:'ひらめきん',en:'Soleus',depth:'中間層',
      origin:'腓骨頭と腓骨上部の後面、脛骨のヒラメ筋線と内側縁、両骨間の腱弓。',
      insertion:'アキレス腱を介して踵骨隆起の後面。',
      nerve:'脛骨神経',
      action:'足関節の底屈。立位で下腿が前へ傾くのを制御する。膝を曲げて腓腹筋が短くなった姿勢でも働く。',
      landmark:'腓腹筋の奥に広がり、下腿の中ほどから両脇に輪郭が現れる。起始は膝より下にあり、膝関節には作用しない。',
      fascia:'腓腹筋とともに下腿後方の浅い区画に属する。深部の屈筋群との間には横筋間中隔があり、脛骨神経と血管がその近くを走る。',
      trigger:'足底腱膜障害とヒラメ筋の圧痛所見には関連が報告されている。ふくらはぎの張りと踵の痛みが同時にあっても、一定の経路で関連痛が起きるとは限らない。',
      care:'急に片脚が腫れて痛むときは血栓を考慮し、深く押さず直ちに医療機関へ。胸痛や呼吸困難が伴えば119番へ。',
      refs:[lower,posterior,plantar,dvt]
    },
    {
      id:'plantaris',region:'leg',name:'足底筋',kana:'そくていきん',en:'Plantaris',depth:'中間層',
      origin:'大腿骨外側顆上線の下部。腓腹筋外側頭の起始より近位。',
      insertion:'多くはアキレス腱の内側に沿い、踵骨後面へ。付着には個人差がある。',
      nerve:'脛骨神経',
      action:'膝屈曲と足関節底屈をわずかに補助する。',
      landmark:'名称に「足底」と付くが、筋腹は膝裏の外側寄りにある。小さな筋腹から細長い腱が下腿の内側へ斜走する。欠如する人もいる。',
      fascia:'腱は腓腹筋とヒラメ筋の間を通る。足裏に扇状に広がる足底腱膜とは別の構造。',
      trigger:'アキレス腱の内側に圧痛があっても、そこは足底筋の筋腹から遠い。隣接する腱や周囲組織を含め、圧痛だけで由来を区別することは難しい。',
      care:'踏み出した瞬間に後ろから蹴られたような衝撃があり、蹴り出しにくくなった場合は、アキレス腱断裂などを考えて施術を避け、早急に整形外科へ。',
      refs:[lower,posterior,achilles]
    },
    {
      id:'popliteus',region:'leg',name:'膝窩筋',kana:'しっかきん',en:'Popliteus',depth:'深層',
      origin:'大腿骨外側顆の膝窩筋溝。',
      insertion:'脛骨後面のヒラメ筋線より上方。',
      nerve:'脛骨神経',
      action:'足が浮いた状態では下腿を内旋し、接地時には大腿を外旋する。膝を伸ばし切った位置から曲げ始めるのを助ける。',
      landmark:'外側の関節裂隙付近から脛骨後面へ、内下方に扇状に広がる。膝窩の床の一部をつくり、足関節をまたがない。',
      fascia:'筋の表面を覆う筋膜より浅い側に膝窩動静脈や脛骨神経が通る。体表と筋の間には神経・血管が介在する。',
      trigger:'膝裏の奥の痛みは関節包や腱、血管周囲の症状と重なる。膝窩中央の圧痛を膝窩筋のトリガーポイントとみなすことはできない。',
      care:'膝裏のくぼみを深く圧迫しない。新たな腫れやしこり、拍動を感じる膨らみがある場合は揉まずに医療機関へ。',
      refs:[lower,posterior,pop,dvt]
    },
    {
      id:'tibialis-posterior',region:'leg',name:'後脛骨筋',kana:'こうけいこつきん',en:'Tibialis posterior',depth:'深層',
      origin:'脛骨と腓骨の互いに向き合う後面、下腿骨間膜の後面。',
      insertion:'主に舟状骨粗面。腱の一部は楔状骨や第2〜4中足骨底などへ広がる。',
      nerve:'脛骨神経',
      action:'足部の内がえしと足関節底屈。荷重に伴う内側縦アーチの低下を動的に制御する。',
      landmark:'下腿後面で長趾屈筋と長母趾屈筋に挟まれた深い位置にある。内くるぶしの後ろを回る3本の腱のうち、最も前を通る。',
      fascia:'屈筋支帯の下を抜けた腱は舟状骨へ向かう。支帯の内側には脛骨神経や後脛骨動静脈も収まる。',
      trigger:'足底腱膜障害との関連を調べた研究がある。内くるぶしから舟状骨に沿った痛みは腱の走行とも重なるため、深い筋腹の関連痛と決めつけない。',
      care:'内くるぶしの下に腫れや痛みがあり、土踏まずが以前より低くなっている場合は、後脛骨筋腱の機能低下も考え整形外科に相談する。',
      refs:[lower,posterior,tunnel,plantar,flat]
    },
    {
      id:'flexor-digitorum-longus',region:'leg',name:'長趾屈筋',kana:'ちょうしくっきん',en:'Flexor digitorum longus',depth:'深層',
      origin:'脛骨後面のヒラメ筋線より下、内側寄り。',
      insertion:'第2〜5趾の末節骨底の足底側。',
      nerve:'脛骨神経',
      action:'第2〜5趾の先端の関節まで曲げる。足関節底屈と足の縦アーチの保持を助ける。',
      landmark:'筋腹は下腿後内側の深部。腱は内くるぶしの後ろで後脛骨筋腱のすぐ後方を通り、足底で4本に分かれる。',
      fascia:'足底で長母趾屈筋腱と交差する部分をヘンリー結節と呼ぶ。足底方形筋が長趾屈筋腱に付き、虫様筋はこの腱から起こる。',
      trigger:'足趾を丸めると足底に痛みが出る場合、長趾屈筋の腱と複数の内在筋が同時に働く。下腿後内側の圧痛との関係は動きと場所を分けて考える。',
      care:'内くるぶしの後ろから足底に走るしびれは神経の症状でも起こる。屈筋支帯の下を押し込まず、続く場合は受診を勧める。',
      refs:[lower,posterior,nerve,tunnel]
    },
    {
      id:'flexor-hallucis-longus',region:'leg',name:'長母趾屈筋',kana:'ちょうぼしくっきん',en:'Flexor hallucis longus',depth:'深層',
      origin:'腓骨後面の下方約3分の2と下腿骨間膜。',
      insertion:'母趾末節骨底の足底側。',
      nerve:'脛骨神経',
      action:'母趾の趾節間関節と中足趾節関節を曲げる。歩行の蹴り出しや足関節底屈を助ける。',
      landmark:'筋腹は下腿後外側の奥にあるが、腱は足首の後面から内側へ向かう。踵骨の載距突起の下を通って母趾へ至る。',
      fascia:'屈筋支帯の深部を通り、足底で長趾屈筋腱と交差する。母趾の付け根では短母趾屈筋の二つの種子骨の間を進む。',
      trigger:'足底腱膜障害の患側でトリガーポイントがみられた報告がある。母趾を曲げる際の足首後方の引っかかりは、腱の滑走と関わる可能性もある。',
      care:'足首後方や母趾球に鋭い痛みがある場合は、腱や種子骨に強い圧を加えず、荷重時の痛みや動かしにくさを医療機関で確認する。',
      refs:[lower,posterior,nerve,plantar,chronic]
    },
    {
      id:'tibialis-anterior',region:'leg',name:'前脛骨筋',kana:'ぜんけいこつきん',en:'Tibialis anterior',depth:'浅層',
      origin:'脛骨外側顆と脛骨外側面の上部、下腿骨間膜。',
      insertion:'内側楔状骨と第1中足骨底の内側から足底面。',
      nerve:'深腓骨神経',
      action:'足関節を背屈し、足部を内がえしする。歩行中につま先を上げ、踵接地後には前足部が急に落ちるのを抑える。',
      landmark:'すねの骨の前縁からすぐ外側にある。足首を上げると、足関節前面の伸筋腱のうち最も内側に太い腱が浮かぶ。',
      fascia:'下腿筋膜と下腿骨間膜に囲まれた前区画にあり、腱は伸筋支帯の下を通る。深部には前脛骨動脈と深腓骨神経が走る。',
      trigger:'下腿上部の筋腹から足関節の前内側や母趾の甲側へ響く例が記載されている。痛みの分布には個人差があり、神経や関節由来の痛みとも重なる。',
      care:'すねに急な激痛が生じ、強い張りやしびれ、動かしにくさを伴う場合は、急性コンパートメント症候群を疑い施術を中止して救急要請する。',
      refs:[anterior,ultrasound,tibialis,ankle,acute]
    },
    {
      id:'extensor-digitorum-longus',region:'leg',name:'長趾伸筋',kana:'ちょうししんきん',en:'Extensor digitorum longus',depth:'浅層',
      origin:'脛骨外側顆、腓骨の前面、下腿骨間膜。',
      insertion:'第2〜5趾の趾背腱膜を介し、中節骨底と末節骨底へ。',
      nerve:'深腓骨神経',
      action:'第2〜5趾を伸ばし、足関節の背屈を助ける。',
      landmark:'前脛骨筋の外側を下行する。足の甲で第2〜5趾へ向かう4本の長い腱が、足趾の伸展で目立つ。',
      fascia:'伸筋支帯の下で腱が足背に出る。第2〜4趾では短趾伸筋の腱も加わり、趾背腱膜に力を伝える。',
      trigger:'長趾伸筋の索状の硬さや関連痛に関して、検者間で一致した項目がある一方、検者間の一致度は項目によってばらついた。靴による足背の圧迫も区別したい。',
      care:'急に足趾や足首を上げづらくなり、歩くとつまずく場合は神経の障害も考えて早急に受診する。',
      refs:[anterior,ultrasound,foot,ankle,drop]
    },
    {
      id:'extensor-hallucis-longus',region:'leg',name:'長母趾伸筋',kana:'ちょうぼししんきん',en:'Extensor hallucis longus',depth:'深層',
      origin:'腓骨前面の中部と下腿骨間膜。',
      insertion:'母趾末節骨底の背側。',
      nerve:'深腓骨神経',
      action:'母趾の先端と付け根の関節を伸ばし、足関節の背屈を助ける。',
      landmark:'筋腹は前脛骨筋と長趾伸筋の間の深部にある。母趾を上げたときに先端に向かって走る腱が足背から見える。',
      fascia:'足関節前面で伸筋支帯の下を通る。足背では長母趾伸筋腱の外側付近を足背動脈と深腓骨神経が走る。',
      trigger:'母趾の付け根や甲の圧痛は、靴による局所の圧迫や腱の症状でも生じる。筋腹は深く、痛む場所だけではどの組織が関わるか特定しにくい。',
      care:'母趾と第2趾の間にしびれが出る場合は深腓骨神経の感覚領域と重なる。足の甲を強く押さず、急な筋力低下があれば速やかに受診する。',
      refs:[anterior,ultrasound,nerve,dorsum,drop]
    },
    {
      id:'fibularis-tertius',region:'leg',name:'第三腓骨筋',kana:'だいさんひこつきん',en:'Fibularis tertius',depth:'浅層',
      origin:'腓骨前面の下部と下腿骨間膜。',
      insertion:'第5中足骨底の背側付近。',
      nerve:'深腓骨神経',
      action:'足部の外がえしと足関節の背屈を助ける。長・短腓骨筋とは足首の前後で腱の通り道が異なる。',
      landmark:'下腿前区画の遠位外側にある。長趾伸筋と連続することが多く、筋自体がない人もいる。',
      fascia:'外くるぶしの前方で伸筋支帯の下を通り、第5趾へ向かう長趾伸筋腱の外側を走る。',
      trigger:'足首前外側の圧痛には長趾伸筋や周囲の靱帯も関わりうる。小さく形態差も大きいため、特定の一点を全員に当てはめることはできない。',
      care:'足首をひねった後に第5中足骨の根元が痛む場合は、骨や靱帯の損傷も想定して施術を控え、医療機関へ。',
      refs:[anterior,lower,sprain,dorsum]
    },
    {
      id:'fibularis-longus',region:'leg',name:'長腓骨筋',kana:'ちょうひこつきん',en:'Fibularis longus',depth:'浅層',
      origin:'腓骨頭と腓骨外側面の上部。',
      insertion:'第1中足骨底と内側楔状骨の足底側。',
      nerve:'浅腓骨神経',
      action:'足部を外がえしし、足関節底屈を補助する。足底を横切る腱が足の横アーチを支える。',
      landmark:'下腿外側の近位で短腓骨筋を覆う。腱は外くるぶしの後面から立方骨の溝に入り、足裏を斜めに横切って母趾側へ進む。',
      fascia:'外くるぶしの後ろで上腓骨筋支帯が長・短腓骨筋腱を骨の溝に保つ。筋腹の近くには浅腓骨神経が通る。',
      trigger:'外くるぶしの周囲から足の外側へ広がる関連痛の記述がある。足底腱膜障害の研究では反対側にも圧痛所見が多く、圧痛の有無と症状は一対一に対応しない。',
      care:'膝外側の腓骨頭から腓骨頸にかけて総腓骨神経が浅く通る。持続圧を避け、足の甲にしびれが出たら直ちに中止する。',
      refs:[foot,groove,lateral,plantar,drop]
    },
    {
      id:'fibularis-brevis',region:'leg',name:'短腓骨筋',kana:'たんひこつきん',en:'Fibularis brevis',depth:'中間層',
      origin:'腓骨外側面の中部から下部。',
      insertion:'第5中足骨粗面。小趾側にある第5中足骨の根元。',
      nerve:'浅腓骨神経',
      action:'足部の外がえしを担い、足関節の底屈も助ける。',
      landmark:'長腓骨筋の深部にあり、筋腹は長腓骨筋より遠位まで続く。外くるぶしの後ろでは短腓骨筋腱が骨に近い側を通る。',
      fascia:'上腓骨筋支帯の下で長腓骨筋腱と並ぶ。外くるぶしを回った後、短腓骨筋腱は足の外縁に沿い、長腓骨筋腱は足底へ向かう。',
      trigger:'外くるぶし周囲の関連痛は長腓骨筋の報告と重なる。短腓骨筋のトリガーポイントを調べた研究では、評価者によって検出の一致度に幅があった。',
      care:'足首の捻挫後、外くるぶしの後ろに腫れや腱がずれる感覚が続く場合は、腱や支帯の損傷も考えて整形外科へ。',
      refs:[foot,groove,lateral,ankle,sprain]
    },
    {
      id:'extensor-digitorum-brevis',region:'foot',name:'短趾伸筋',kana:'たんししんきん',en:'Extensor digitorum brevis',depth:'浅層',
      origin:'踵骨の上外側面、下伸筋支帯など。',
      insertion:'通常は第2〜4趾の長趾伸筋腱に合流して趾背腱膜へ。',
      nerve:'深腓骨神経',
      action:'第2〜4趾の伸展を助ける。下腿から来る長趾伸筋と異なり、足関節には直接作用しない。',
      landmark:'外くるぶしの前下方、足の甲の外側にある平たい筋腹。長趾伸筋の腱の下から斜め前へ広がる。',
      fascia:'筋の内側部は短母趾伸筋として区別される。深腓骨神経の外側枝は筋腹の深面を通る。',
      trigger:'足の甲の外側にある膨らみは、足趾を伸ばすと目立つ正常な筋腹の場合もある。圧痛を伴うときは、靴の当たり方や捻挫後の腫れとの関係も確認する。',
      care:'外傷直後から腫れや皮下出血があり、体重をかけられない場合は、足部の骨折も考慮して揉まずに早急に受診する。',
      refs:[foot,sole,nerve,dorsum]
    },
    {
      id:'extensor-hallucis-brevis',region:'foot',name:'短母趾伸筋',kana:'たんぼししんきん',en:'Extensor hallucis brevis',depth:'浅層',
      origin:'踵骨の上外側面と下伸筋支帯。',
      insertion:'母趾基節骨底の背側。',
      nerve:'深腓骨神経',
      action:'母趾の付け根の中足趾節関節を伸ばす。末節骨まで届く長母趾伸筋と役割が異なる。',
      landmark:'短趾伸筋の最も内側に位置し、足背の外側から母趾の付け根へ斜めに向かう。',
      fascia:'短母趾伸筋腱の下を深腓骨神経の内側枝が通り、第1趾間へ向かう。足背動脈も近くを走る。',
      trigger:'母趾を上げたときの付け根の痛みには、両方の伸筋腱や関節が関与しうる。足背の筋腹に圧痛があっても、母趾側に響く原因の確定はできない。',
      care:'母趾の付け根が急に赤く腫れ、熱を持って強く痛む場合はマッサージを避け、速やかに医療機関に相談する。',
      refs:[foot,sole,nerve,dorsum]
    },
    {
      id:'abductor-hallucis',region:'foot',name:'母趾外転筋',kana:'ぼしがいてんきん',en:'Abductor hallucis',depth:'浅層',
      origin:'踵骨隆起内側突起、屈筋支帯、足底腱膜。',
      insertion:'母趾基節骨底の内側。',
      nerve:'内側足底神経',
      action:'母趾を第2趾から離す方向へ動かし、付け根の屈曲を助ける。内側縦アーチを支える筋の一つ。',
      landmark:'足底第1層の内側。踵の内側から土踏まずの縁を通り、母趾球へ続く膨らみをつくる。',
      fascia:'筋の深部と足底方形筋の間を内側足底神経が進む。足底腱膜の中央部に沿う短趾屈筋とは左右に並ぶ。',
      trigger:'足底腱膜障害のある人で圧痛を伴う所見が報告されている。踵の内側には足底腱膜も付着し、感じる場所だけでは両者を区別しにくい。',
      care:'土踏まずから母趾側に焼ける感覚やしびれが広がるときは神経の圧迫も考え、筋の奥を探るような圧は避ける。',
      refs:[sole,nerve,plantar,chronic]
    },
    {
      id:'flexor-digitorum-brevis',region:'foot',name:'短趾屈筋',kana:'たんしくっきん',en:'Flexor digitorum brevis',depth:'浅層',
      origin:'踵骨隆起内側突起、足底腱膜、両側の筋間中隔。',
      insertion:'第2〜5趾の中節骨の両側。',
      nerve:'内側足底神経',
      action:'第2〜5趾の近位趾節間関節を曲げる。足趾の付け根の屈曲も助ける。',
      landmark:'足底第1層の中央。母趾外転筋と小趾外転筋の間にあり、足底腱膜のすぐ奥で踵から前足部へ広がる。',
      fascia:'各腱は途中で二つに分かれ、間を長趾屈筋腱が通る。短趾屈筋腱は中節骨、長趾屈筋腱は末節骨に達する。',
      trigger:'土踏まずの中央で感じる硬いすじには足底腱膜も含まれる。足趾を反らすと腱膜が中足骨頭に巻きついて張るため、この硬さだけで筋内の圧痛点とはいえない。',
      care:'踵の骨に近い一点で荷重痛が続くときは、足底腱膜の付着部や踵骨の障害も考慮し、繰り返し強く押さない。',
      refs:[lower,sole,windlass,chronic,stress]
    },
    {
      id:'abductor-digiti-minimi-foot',region:'foot',name:'小趾外転筋',kana:'しょうしがいてんきん',en:'Abductor digiti minimi (foot)',depth:'浅層',
      origin:'踵骨隆起の内側・外側突起、足底腱膜。',
      insertion:'小趾基節骨底の外側。',
      nerve:'外側足底神経の第1枝（下踵骨神経）',
      action:'小趾を第4趾から離す方向へ動かし、付け根を曲げるのを助ける。',
      landmark:'足底第1層の外側。踵から小趾へ足の外縁に沿って走る。第5中足骨の根元に終わる短腓骨筋腱よりも先まで達する。',
      fascia:'短趾屈筋との間に筋間中隔がある。支配神経は踵の内側から足底の深部を外方へ向かう。',
      trigger:'足裏の外縁にある筋腹の圧痛と、小趾側の骨の突出部に限局する痛みを区別する。踵側の症状には下踵骨神経も関わりうる。',
      care:'走る距離を増やした後などに第5中足骨上の一点が痛み続ける場合は、疲労骨折も考え施術を控えて整形外科へ。',
      refs:[lower,sole,tunnel,stress]
    },
    {
      id:'quadratus-plantae',region:'foot',name:'足底方形筋',kana:'そくていほうけいきん',en:'Quadratus plantae',depth:'中間層',
      origin:'踵骨の内側面と足底側の外側部から二つの頭で起こる。',
      insertion:'長趾屈筋腱の後外側部。',
      nerve:'外側足底神経',
      action:'内側から斜めに入る長趾屈筋腱の牽引方向を調整し、第2〜5趾の屈曲を助ける。',
      landmark:'足底第2層。踵の前方で短趾屈筋の奥に広がる。膝裏近くに筋腹がある足底筋とは別の筋。',
      fascia:'短趾屈筋との間を外側足底神経が走り、内側では母趾外転筋との間を内側足底神経が通る。',
      trigger:'慢性的な足底の踵痛を調べた症例対照研究では、普段の痛みが再現される活動性トリガーポイントが短母趾屈筋とともに多くみられた。因果関係までは示していない。',
      care:'表層からは短趾屈筋や腱膜越しになる。深さを求めて圧を増すと足底神経を刺激しうるため、しびれや電撃感があれば中止する。',
      refs:[lower,sole,nerve,heel]
    },
    {
      id:'lumbricals-foot',region:'foot',name:'足の虫様筋',kana:'あしのちゅうようきん',en:'Lumbricals of foot',depth:'中間層',
      origin:'長趾屈筋の4本の腱。第1虫様筋は1本の腱から、第2〜4虫様筋は隣り合う腱から起こる。',
      insertion:'第2〜5趾の内側から各趾の趾背腱膜へ。',
      nerve:'第1虫様筋は内側足底神経、第2〜4虫様筋は外側足底神経。',
      action:'第2〜5趾の付け根を曲げながら、先の二つの関節を伸ばす。足趾を丸めずに足底へ向ける動きに関わる。',
      landmark:'足底第2層の前方。各筋は対応する長趾屈筋腱の母趾側を走る。第1虫様筋が向かうのは第2趾。',
      fascia:'足底を走る屈筋の腱から起こり、足趾の側面を回って背側の伸筋腱膜に張力を伝える。',
      trigger:'足趾の付け根にある小さな圧痛点には屈筋腱や関節周囲も重なる。虫様筋は細く、足裏の一点の圧痛から4本を個別に特定するのは難しい。',
      care:'特に第3〜4趾の間に焼けるような痛みやしびれがあればモートン病などを考える。前足部を左右から強く挟まない。',
      refs:[foot,sole,lam,morton]
    },
    {
      id:'flexor-hallucis-brevis',region:'foot',name:'短母趾屈筋',kana:'たんぼしくっきん',en:'Flexor hallucis brevis',depth:'深層',
      origin:'立方骨と外側楔状骨の足底面など。',
      insertion:'内側・外側の腱がそれぞれ種子骨を含み、母趾基節骨底の両側に付く。',
      nerve:'主に内側足底神経。外側頭には外側足底神経が加わることがある。',
      action:'母趾の中足趾節関節を曲げる。母趾球で地面を支えるときに働く。',
      landmark:'足底第3層の母趾側。第1中足骨に沿い、母趾の付け根の手前で内側と外側に分かれる。',
      fascia:'二つの腱に含まれる種子骨の間を長母趾屈筋腱が通る。長母趾屈筋は母趾の先端まで届く。',
      trigger:'足底の踵痛を対象にした研究では、この筋の領域で普段の痛みに似た関連痛が報告された。母趾球の圧痛だけで踵痛の原因を断定することはできない。',
      care:'母趾球の硬い二点は正常な種子骨の可能性がある。蹴り出しでその部分が痛むときは種子骨障害も考え、硬さを取ろうと押し続けない。',
      refs:[sole,lower,heel,chronic]
    },
    {
      id:'adductor-hallucis',region:'foot',name:'母趾内転筋',kana:'ぼしないてんきん',en:'Adductor hallucis',depth:'深層',
      origin:'斜頭は第2〜4中足骨底の足底面など。横頭は第3〜5中足趾節関節の底側靱帯や深横中足靱帯。',
      insertion:'母趾基節骨底の外側。横頭は斜頭に合流する形も多く、付着に個人差がある。',
      nerve:'外側足底神経深枝',
      action:'母趾を第2趾に近づけ、足の横アーチを支える。',
      landmark:'足底第3層。斜頭は中足部から母趾へ斜めに走り、横頭は足趾の付け根に沿って横向きに走る。',
      fascia:'横頭が付く深横中足靱帯の足底側には趾へ向かう神経が通る。斜頭の深面には足底動脈弓がある。',
      trigger:'慢性の踵痛を扱った症例対照研究で評価された筋の一つ。研究では複数の筋を調べており、母趾側や前足部の圧痛をこの筋だけに帰すことはできない。',
      care:'前足部に荷重したとき趾間にしびれが走る場合は、神経の症状を考慮して深い圧迫を避ける。症状が続けば整形外科へ。',
      refs:[lower,sole,transverse,heel,morton]
    },
    {
      id:'flexor-digiti-minimi-brevis-foot',region:'foot',name:'短小趾屈筋',kana:'たんしょうしくっきん',en:'Flexor digiti minimi brevis (foot)',depth:'深層',
      origin:'第5中足骨底の足底面。',
      insertion:'小趾基節骨底の外側。',
      nerve:'外側足底神経浅枝',
      action:'小趾の中足趾節関節を曲げる。小趾先端まで曲げる動きには長趾屈筋も関わる。',
      landmark:'足底第3層の外側。第5中足骨に沿い、小趾外転筋よりも深い位置で小趾の付け根に向かう。',
      fascia:'踵から続く小趾外転筋と異なり、中足部から始まる短い筋。小趾基節骨の外側では両筋の停止が近接する。',
      trigger:'小趾の付け根に限局する痛みは、狭い靴で生じる局所の圧迫や中足趾節関節の負担とも重なる。圧痛で筋を区別するより、靴や荷重との関係が手がかりになる。',
      care:'皮膚に傷や強い赤みがある場合は触れない。第5中足骨の骨に沿う痛みが続く場合は、骨の障害も含めて医療機関で確認する。',
      refs:[lower,sole,chronic,stress]
    },
    {
      id:'plantar-interossei',region:'foot',name:'底側骨間筋',kana:'ていそくこっかんきん',en:'Plantar interossei',depth:'深層',
      origin:'第3〜5中足骨のそれぞれの内側面。',
      insertion:'第3〜5趾の基節骨底内側と趾背腱膜。',
      nerve:'外側足底神経',
      action:'第3〜5趾を第2趾へ近づける内転。付け根の屈曲と、先の関節の伸展も助ける。',
      landmark:'足底第4層。3本の筋はそれぞれ1本の中足骨から起こる。足趾の内転・外転の基準線は第2趾を通る。',
      fascia:'中足骨間の足底寄りに位置する単羽状筋。虫様筋とともに趾背腱膜を介して足趾の細かな動きを調整する。',
      trigger:'前足部の深い圧痛には中足骨、関節、趾神経などが関わりうる。足底骨間筋とも呼ばれるこの筋群のうち、どの筋に由来するかを圧痛だけで判定しにくい。',
      care:'足趾同士の向かい合う面にしびれや灼熱感が出る場合は、趾神経の圧迫も考えて中足骨の間に圧を加えない。',
      refs:[lower,sole,foot,morton]
    },
    {
      id:'dorsal-interossei-foot',region:'foot',name:'足の背側骨間筋',kana:'あしのはいそくこっかんきん',en:'Dorsal interossei of foot',depth:'深層',
      origin:'第1〜5中足骨の隣り合う面。各筋は2本の中足骨から起こる。',
      insertion:'第1筋は第2趾基節骨底の内側、第2〜4筋は第2〜4趾基節骨底の外側。趾背腱膜にも線維を送る。',
      nerve:'外側足底神経',
      action:'第2〜4趾を第2趾の軸から離す外転。第2趾は両側に筋が付くため、左右どちらにも動ける。付け根の屈曲も助ける。',
      landmark:'足底第4層に分類される4本の筋。中足骨間を満たし、底側骨間筋よりも足の甲に近い。',
      fascia:'隣り合う骨から中央の腱へ両側の筋線維が集まる両羽状筋。足背を縦走する長趾伸筋腱より深い位置にある。',
      trigger:'足の甲を押したときの痛みには、靴の圧迫や骨への反復負荷も関係する。中足骨の真上と骨の間で、痛みの中心がどこにあるかを区別する。',
      care:'運動量が増えた後に足の甲が腫れ、中足骨上の限られた場所が歩くたびに痛む場合は疲労骨折も疑う。施術を控え整形外科に相談する。',
      refs:[lower,sole,foot,stress,dorsum]
    }
  ]);

  window.sources.push(...[
    {url:lower,title:'Muscles of the Lower Limb',publisher:'University of Arkansas for Medical Sciences'},
    {url:posterior,title:'Anatomy, Bony Pelvis and Lower Limb: Leg Posterior Compartment',publisher:'StatPearls / NCBI Bookshelf'},
    {url:anterior,title:'Anatomy, Bony Pelvis and Lower Limb: Leg Anterior Compartment',publisher:'StatPearls / NCBI Bookshelf'},
    {url:foot,title:'Anatomy, Bony Pelvis and Lower Limb, Foot Muscles',publisher:'StatPearls / NCBI Bookshelf'},
    {url:sole,title:'Muscles of the Foot',publisher:'TeachMeAnatomy'},
    {url:pop,title:'The Popliteal Fossa',publisher:'TeachMeAnatomy'},
    {url:nerve,title:'Anatomy, Bony Pelvis and Lower Limb, Foot Nerves',publisher:'StatPearls / NCBI Bookshelf'},
    {url:tunnel,title:'Posterior Tarsal Tunnel Syndrome',publisher:'StatPearls / NCBI Bookshelf'},
    {url:heel,title:'Active Muscle Trigger Points Are Associated with Pain and Related Disability in Patients with Plantar Heel Pain: A Case-Control Study',publisher:'Pain Medicine · 2020'},
    {url:plantar,title:'Association between trigger points in hamstring, posterior leg, foot muscles and plantar fasciopathy: A cross-sectional study',publisher:'Journal of Bodywork and Movement Therapies · 2020'},
    {url:ankle,title:'Interrater Reliability in the Clinical Evaluation of Myofascial Trigger Points in Three Ankle Muscles',publisher:'Journal of Manipulative and Physiological Therapeutics · 2016'},
    {url:leg,title:'Reliability of Trigger Point Evaluation in the Lower Leg Muscles',publisher:'Pain Medicine · 2021'},
    {url:lateral,title:'Anatomical study of peroneal longus and brevis innervation and its spatial relationship with trigger points',publisher:'PubMed Central'},
    {url:tibialis,title:'Anatomical study of the innervation of the tibialis anterior muscle and its relationship with myofascial trigger points',publisher:'PubMed Central'},
    {url:groove,title:'The histological structure of the malleolar groove of the fibula in man: its direct bearing on the displacement of peroneal tendons and their surgical repair',publisher:'Journal of Anatomy · 2003'},
    {url:windlass,title:'The extensibility of the plantar fascia influences the windlass mechanism during human running',publisher:'Proceedings of the Royal Society B · 2021'},
    {url:lam,title:'Degenerated lumbricals in the feet of adult human cadavers: case series',publisher:'PubMed Central'},
    {url:transverse,title:'The transverse head of adductor hallucis',publisher:'Anatomischer Anzeiger · 1979'},
    {url:ultrasound,title:'Ultrasound of the ankle',publisher:'PubMed Central'},
    {url:dvt,title:'DVT (deep vein thrombosis)',publisher:'NHS'},
    {url:acute,title:'Compartment syndrome',publisher:'NHS'},
    {url:dorsum,title:'Pain in the top of the foot',publisher:'NHS'},
    {url:achilles,title:'スポーツ損傷シリーズ 9　アキレス腱断裂（PDF）',publisher:'日本スポーツ整形外科学会'},
    {url:stress,title:'スポーツ損傷シリーズ 8　疲労骨折（PDF）',publisher:'日本スポーツ整形外科学会'},
    {url:flat,title:'成人期扁平足',publisher:'日本整形外科学会'},
    {url:chronic,title:'足の慢性障害',publisher:'日本整形外科学会'},
    {url:morton,title:'モートン病',publisher:'日本整形外科学会'},
    {url:drop,title:'腓骨神経麻痺',publisher:'日本整形外科学会'},
    {url:sprain,title:'捻挫',publisher:'日本整形外科学会'}
  ]);
})();

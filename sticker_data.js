/* ============================================================
   にほんちず探検隊！ シールデータ (sticker_data.js)
   47都道府県 × 2〜3種類 ＝ 全134枚
   - id    : 一意のID
   - pref  : 都道府県ID（map_data.js の PREFECTURES と対応）
   - name  : シールの名前（特産品・名所・地形）
   - emoji : シールの絵文字アイコン
   - kind  : food（食べ物・特産品）/ place（名所・文化）/ nature（自然・地形）
   - rare  : true のシールは金枠＋キラキラのレアシール（満点ボーナス等で獲得）
   - trivia: タップで読める豆知識（小学生向け）
   ============================================================ */

const STICKERS = [
  /* ===== 北海道 ===== */
  { id: "hokkaido-milk", pref: "hokkaido", name: "牛乳", emoji: "🥛", kind: "food", rare: false, trivia: "北海道は牛乳（生乳）の生産量が日本一で、全国の半分以上を作っています。広い牧草地で牛を育てる酪農がさかんです。" },
  { id: "hokkaido-ishikari", pref: "hokkaido", name: "石狩平野", emoji: "🌾", kind: "nature", rare: false, trivia: "石狩川の下流に広がる平野です。札幌市があり、お米や野菜作りがさかんです。昔は泥炭地が多く、長い時間をかけて農地に変えられました。" },
  { id: "hokkaido-ryuhyo", pref: "hokkaido", name: "流氷", emoji: "🧊", kind: "nature", rare: true, trivia: "冬になるとオホーツク海から流氷が流れ着きます。網走や紋別で見ることができ、流氷には「海の妖精」クリオネが暮らしています。" },
  /* ===== 青森県 ===== */
  { id: "aomori-apple", pref: "aomori", name: "りんご", emoji: "🍎", kind: "food", rare: true, trivia: "青森県はりんごの生産量が日本一で、全国の約6割を作っています。津軽平野を中心に、「ふじ」や「王林」などの品種が育てられています。" },
  { id: "aomori-shirakami", pref: "aomori", name: "白神山地", emoji: "🌲", kind: "nature", rare: false, trivia: "世界遺産に登録された、世界最大級のブナの原生林です。青森県と秋田県にまたがり、クマゲラなど多くの生き物が暮らしています。" },
  { id: "aomori-nebuta", pref: "aomori", name: "ねぶた祭り", emoji: "🏮", kind: "place", rare: false, trivia: "青森市の夏祭りで、大きな人形の灯籠（ねぶた）を引いて町を練り歩きます。「ラッセラー」というかけ声が有名です。" },
  /* ===== 岩手県 ===== */
  { id: "iwate-wanko", pref: "iwate", name: "わんこそば", emoji: "🍲", kind: "food", rare: false, trivia: "一口サイズのそばを、お椀に次々と入れてもらって食べる岩手の郷土料理です。ふたを閉めるまで止まらないので、お腹いっぱいになります。" },
  { id: "iwate-chusonji", pref: "iwate", name: "中尊寺金色堂", emoji: "⛩️", kind: "place", rare: true, trivia: "平泉にある、全体に金箔がはられたお堂です。平安時代の終わりに建てられ、世界遺産「平泉」の中心になっています。" },
  { id: "iwate-rias", pref: "iwate", name: "リアス海岸", emoji: "🌊", kind: "nature", rare: false, trivia: "三陸海岸は、のこぎりの歯のようにギザギザに入り組んだ海岸（リアス海岸）です。波が静かな湾では、かきやホタテの養殖がさかんです。" },
  /* ===== 宮城県 ===== */
  { id: "miyagi-gyutan", pref: "miyagi", name: "牛タン", emoji: "🍖", kind: "food", rare: false, trivia: "仙台名物の牛タン焼きは、厚く切った牛の舌を塩味で焼いた料理です。戦後、仙台の料理人が広めたと言われています。" },
  { id: "miyagi-matsushima", pref: "miyagi", name: "松島", emoji: "🏝️", kind: "place", rare: true, trivia: "大小260もの島が浮かぶ景色で有名な、日本三景の一つです。俳人の松尾芭蕉が、その美しさに句が作れなかったという話が残っています。" },
  { id: "miyagi-zunda", pref: "miyagi", name: "ずんだ", emoji: "🍡", kind: "food", rare: false, trivia: "枝豆をすりつぶして作る、鮮やかな緑色のあんです。ずんだ餅やずんだシェイクなど、宮城の新しい名物になっています。" },
  /* ===== 秋田県 ===== */
  { id: "akita-kiritanpo", pref: "akita", name: "きりたんぽ", emoji: "🍢", kind: "food", rare: false, trivia: "つぶしたご飯を棒に巻いて焼いた、秋田の郷土料理です。比内地鶏のだしで煮る「きりたんぽ鍋」が有名です。" },
  { id: "akita-namahage", pref: "akita", name: "なまはげ", emoji: "👹", kind: "place", rare: true, trivia: "大晦日に鬼の姿で家々を訪れる、男鹿半島の伝統行事です。「来訪神」としてユネスコの無形文化遺産に登録されています。" },
  { id: "akita-tazawa", pref: "akita", name: "田沢湖", emoji: "💧", kind: "nature", rare: false, trivia: "日本で一番深い湖で、深さは423mもあります。深いため冬でも凍らず、美しい瑠璃色の水で知られます。" },
  /* ===== 山形県 ===== */
  { id: "yamagata-cherry", pref: "yamagata", name: "さくらんぼ", emoji: "🍒", kind: "food", rare: true, trivia: "山形県はさくらんぼの生産量が日本一で、全国の約7割を作っています。「佐藤錦」が有名な品種です。盆地の気候が栽培に向いています。" },
  { id: "yamagata-zao", pref: "yamagata", name: "蔵王の樹氷", emoji: "❄️", kind: "nature", rare: false, trivia: "冬、蔵王の山に雪と氷がついてできる大きな氷の木です。その姿から「スノーモンスター」とも呼ばれます。" },
  { id: "yamagata-mogami", pref: "yamagata", name: "最上川", emoji: "⛵", kind: "nature", rare: false, trivia: "山形県を流れる大きな川です。昔は舟で米や紅花を運ぶ交通の大動脈でした。松尾芭蕉の句「五月雨を集めて早し最上川」で有名です。" },
  /* ===== 福島県 ===== */
  { id: "fukushima-momo", pref: "fukushima", name: "もも", emoji: "🍑", kind: "food", rare: false, trivia: "福島県はももの有名な産地で、「献上桃」として贈られるほどの品質を誇ります。福島市を中心に栽培されています。" },
  { id: "fukushima-tsuruga", pref: "fukushima", name: "鶴ヶ城", emoji: "🏯", kind: "place", rare: true, trivia: "会津若松市の城で、日本で唯一、赤い瓦の天守があります。幕末の戊辰戦争の舞台になった城です。" },
  { id: "fukushima-ramen", pref: "fukushima", name: "喜多方ラーメン", emoji: "🍜", kind: "food", rare: false, trivia: "喜多方市のラーメンは、平打ちの縮れ麺とあっさりした醤油スープが特徴です。朝から食べる「朝ラー」の文化があります。" },
  /* ===== 茨城県 ===== */
  { id: "ibaraki-natto", pref: "ibaraki", name: "納豆", emoji: "🫘", kind: "food", rare: false, trivia: "水戸市は納豆で有名な町です。大豆を発酵させて作る納豆は、栄養が豊富な日本の伝統食品です。茨城県はメロンの生産もさかんです。" },
  { id: "ibaraki-tsukuba", pref: "ibaraki", name: "筑波山", emoji: "⛰️", kind: "nature", rare: false, trivia: "標高877mで、男体山と女体山の2つの峰があります。「西の富士、東の筑波」と並び称される、関東の名山です。" },
  { id: "ibaraki-kairakuen", pref: "ibaraki", name: "偕楽園", emoji: "🌸", kind: "place", rare: true, trivia: "水戸市にある日本三名園の一つです。約3,000本の梅の木があり、早春には梅まつりでにぎわいます。" },
  /* ===== 栃木県 ===== */
  { id: "tochigi-ichigo", pref: "tochigi", name: "いちご", emoji: "🍓", kind: "food", rare: true, trivia: "栃木県はいちごの生産量が長年日本一で、「いちご王国」と呼ばれます。「とちおとめ」や「スカイベリー」が有名な品種です。" },
  { id: "tochigi-nikko", pref: "tochigi", name: "日光東照宮", emoji: "⛩️", kind: "place", rare: false, trivia: "江戸幕府を開いた徳川家康をまつる神社で、世界遺産です。「見ざる・言わざる・聞かざる」の三猿の彫刻が有名です。" },
  { id: "tochigi-gyoza", pref: "tochigi", name: "宇都宮餃子", emoji: "🥟", kind: "food", rare: false, trivia: "宇都宮市は餃子の町として知られ、市民一人あたりの餃子の購入量が多いことで有名です。専門店がたくさんあります。" },
  /* ===== 群馬県 ===== */
  { id: "gunma-kusatsu", pref: "gunma", name: "草津温泉", emoji: "♨️", kind: "place", rare: true, trivia: "日本を代表する温泉地で、町の中心の「湯畑」から湯気が立ちのぼります。湯温を下げる「湯もみ」が伝統になっています。" },
  { id: "gunma-konnyaku", pref: "gunma", name: "こんにゃく", emoji: "🍢", kind: "food", rare: false, trivia: "群馬県はこんにゃくいもの生産量が日本一で、全国の9割以上を作っています。下仁田町などが産地です。" },
  { id: "gunma-daruma", pref: "gunma", name: "高崎だるま", emoji: "🎎", kind: "place", rare: false, trivia: "高崎市は縁起だるまの発祥の地とされ、全国のだるまの多くが作られています。眉毛とひげが描かれた顔が特徴です。" },
  /* ===== 埼玉県 ===== */
  { id: "saitama-senbei", pref: "saitama", name: "草加せんべい", emoji: "🍘", kind: "food", rare: false, trivia: "草加市の名物で、日光街道の宿場町だった頃から作られてきました。炭火で一枚ずつ焼く堅焼きせんべいが特徴です。" },
  { id: "saitama-kawagoe", pref: "saitama", name: "川越の町並み", emoji: "🏘️", kind: "place", rare: false, trivia: "「小江戸」と呼ばれる川越には、蔵造りの町並みが残っています。シンボルの「時の鐘」は江戸時代から時を知らせてきました。" },
  { id: "saitama-negi", pref: "saitama", name: "深谷ねぎ", emoji: "🧅", kind: "food", rare: false, trivia: "深谷市は太くて甘いねぎの産地です。冬に甘みが増し、カルシウムが豊富な「ねぎの王様」とも呼ばれます。" },
  /* ===== 千葉県 ===== */
  { id: "chiba-peanut", pref: "chiba", name: "落花生", emoji: "🥜", kind: "food", rare: true, trivia: "千葉県は落花生（ピーナッツ）の生産量が日本一で、全国の約8割を作っています。八街市などが産地です。" },
  { id: "chiba-boso", pref: "chiba", name: "房総半島", emoji: "🏖️", kind: "nature", rare: false, trivia: "千葉県の南部に突き出た半島で、東は太平洋、西は東京湾です。温暖な気候で、冬でも花が咲く「花の半島」です。" },
  { id: "chiba-narita", pref: "chiba", name: "成田山新勝寺", emoji: "⛩️", kind: "place", rare: false, trivia: "成田市にある大きなお寺で、初詣には多くの人が訪れます。参道には名物のうなぎ料理の店が並んでいます。" },
  /* ===== 東京都 ===== */
  { id: "tokyo-skytree", pref: "tokyo", name: "東京スカイツリー", emoji: "🗼", kind: "place", rare: true, trivia: "高さ634mで、自立式の電波塔としては世界一の高さです。「634」は昔の地名「武蔵（むさし）」にかけた数字です。" },
  { id: "tokyo-kaminarimon", pref: "tokyo", name: "浅草・雷門", emoji: "🏮", kind: "place", rare: false, trivia: "浅草寺の入り口にある大きな提灯が目印の門です。正式な名前は「風神雷神門」で、東京の観光名所として人気があります。" },
  { id: "tokyo-ogasawara", pref: "tokyo", name: "小笠原諸島", emoji: "🐢", kind: "nature", rare: false, trivia: "東京から南へ約1,000km離れた島々で、船で約24時間かかります。独自の進化をした生き物が多く、世界遺産に登録されています。" },
  /* ===== 神奈川県 ===== */
  { id: "kanagawa-minatomirai", pref: "kanagawa", name: "横浜港", emoji: "🚢", kind: "place", rare: false, trivia: "横浜港は1859年に開かれた、日本を代表する貿易港です。みなとみらい地区には大観覧車や赤レンガ倉庫があります。" },
  { id: "kanagawa-daibutsu", pref: "kanagawa", name: "鎌倉大仏", emoji: "🗿", kind: "place", rare: true, trivia: "鎌倉の高徳院にある、高さ約11mの青銅の大仏です。昔は大仏殿の中にありましたが、津波で建物が流され、今は屋外に座っています。" },
  { id: "kanagawa-hakone", pref: "kanagawa", name: "箱根温泉", emoji: "♨️", kind: "place", rare: false, trivia: "箱根は古くから続く温泉地で、芦ノ湖からは富士山を眺めることができます。箱根駅伝のゴール地点としても有名です。" },
  /* ===== 新潟県 ===== */
  { id: "niigata-koshihikari", pref: "niigata", name: "コシヒカリ", emoji: "🌾", kind: "food", rare: true, trivia: "新潟県はお米の生産がさかんで、魚沼産コシヒカリは特に有名です。雪解け水と信濃川の水、昼夜の気温差がおいしい米を育てます。" },
  { id: "niigata-toki", pref: "niigata", name: "佐渡のトキ", emoji: "🕊️", kind: "nature", rare: false, trivia: "佐渡島では、一度野生でいなくなったトキを増やして自然に返す取り組みが進められています。トキは国の特別天然記念物です。" },
  { id: "niigata-shinano", pref: "niigata", name: "信濃川", emoji: "🌊", kind: "nature", rare: false, trivia: "長さ367km、日本で一番長い川です。長野県では千曲川と名前が変わり、新潟県の越後平野を潤して日本海に注ぎます。" },
  /* ===== 富山県 ===== */
  { id: "toyama-tateyama", pref: "toyama", name: "立山連峰", emoji: "🏔️", kind: "nature", rare: true, trivia: "3,000m級の山々が連なる北アルプスの一部です。春には雪の壁「雪の大谷」ができる立山黒部アルペンルートが有名です。" },
  { id: "toyama-masuzushi", pref: "toyama", name: "ます寿司", emoji: "🍣", kind: "food", rare: false, trivia: "笹の葉を敷いた丸い木の器に、酢飯と鱒（ます）の切り身を詰めた富山の駅弁です。江戸時代に藩主への献上品として生まれました。" },
  /* ===== 石川県 ===== */
  { id: "ishikawa-kenrokuen", pref: "ishikawa", name: "兼六園", emoji: "🌸", kind: "place", rare: true, trivia: "金沢市にある日本三名園の一つです。冬に木の枝を雪から守る「雪吊り」が、冬の風物詩になっています。" },
  { id: "ishikawa-kinpaku", pref: "ishikawa", name: "金箔", emoji: "✨", kind: "place", rare: false, trivia: "金沢は日本の金箔のほとんどを作っている町です。金箔をのせたソフトクリームなど、金箔を使った製品が人気です。" },
  { id: "ishikawa-noto", pref: "ishikawa", name: "能登半島", emoji: "🌊", kind: "nature", rare: false, trivia: "日本海に突き出た半島で、白米千枚田などの棚田が有名です。豊かな海の幸と里山の景色が残っています。" },
  /* ===== 福井県 ===== */
  { id: "fukui-dinosaur", pref: "fukui", name: "恐竜", emoji: "🦖", kind: "place", rare: true, trivia: "勝山市は日本有数の恐竜化石の発掘地で、新種の恐竜も見つかっています。福井県立恐竜博物館は世界有数の恐竜博物館です。" },
  { id: "fukui-echizengani", pref: "fukui", name: "越前がに", emoji: "🦀", kind: "food", rare: false, trivia: "福井県で水揚げされるズワイガニのオスです。冬の味覚として人気が高く、黄色いタグが本物の目印です。" },
  /* ===== 山梨県 ===== */
  { id: "yamanashi-budo", pref: "yamanashi", name: "ぶどう", emoji: "🍇", kind: "food", rare: true, trivia: "山梨県はぶどうの生産量が日本一です。甲府盆地は日照時間が長く雨が少ないため、ぶどうやももの栽培に向いています。" },
  { id: "yamanashi-fuji", pref: "yamanashi", name: "富士山（山梨側）", emoji: "🗻", kind: "nature", rare: false, trivia: "富士山は山梨県と静岡県の境にあります。山梨側には富士五湖があり、河口湖からの富士山の眺めが有名です。" },
  /* ===== 長野県 ===== */
  { id: "nagano-soba", pref: "nagano", name: "信州そば", emoji: "🍜", kind: "food", rare: false, trivia: "長野県はそばの産地で、戸隠そばが特に有名です。冷涼な気候と清らかな水が、おいしいそばを育てます。" },
  { id: "nagano-kamikochi", pref: "nagano", name: "上高地", emoji: "🏔️", kind: "nature", rare: true, trivia: "北アルプスのふもとにある山岳景勝地で、梓川と河童橋の景色が有名です。自然を守るため、マイカーでは入れません。" },
  { id: "nagano-zenkoji", pref: "nagano", name: "善光寺", emoji: "⛩️", kind: "place", rare: false, trivia: "長野市にある約1,400年の歴史を持つお寺です。「牛に引かれて善光寺参り」という言葉で知られます。" },
  /* ===== 岐阜県 ===== */
  { id: "gifu-shirakawago", pref: "gifu", name: "白川郷", emoji: "🏠", kind: "place", rare: true, trivia: "急な角度の茅葺き屋根「合掌造り」の集落で、世界遺産です。雪深い地域で、大きな屋根は雪が滑り落ちやすい工夫です。" },
  { id: "gifu-hidagyu", pref: "gifu", name: "飛騨牛", emoji: "🥩", kind: "food", rare: false, trivia: "飛騨地方で育てられるブランド牛です。きめ細かい霜降りが特徴で、飛騨高山の観光とともに人気があります。" },
  { id: "gifu-ukai", pref: "gifu", name: "長良川の鵜飼", emoji: "🛶", kind: "place", rare: false, trivia: "鵜（う）を使って鮎を獲る伝統漁法で、1,300年以上の歴史があります。夏の夜、かがり火を灯して行われます。" },
  /* ===== 静岡県 ===== */
  { id: "shizuoka-tea", pref: "shizuoka", name: "お茶", emoji: "🍵", kind: "food", rare: true, trivia: "静岡県はお茶の生産量が日本一です。牧之原台地などに広大な茶畑が広がり、「茶」の文字の形をした茶畑も見られます。" },
  { id: "shizuoka-fuji", pref: "shizuoka", name: "富士山（静岡側）", emoji: "🗻", kind: "nature", rare: false, trivia: "静岡側からは、駿河湾と富士山を一緒に眺めることができます。三保の松原からの眺めは世界遺産の一部です。" },
  { id: "shizuoka-unagi", pref: "shizuoka", name: "浜名湖のうなぎ", emoji: "🍱", kind: "food", rare: false, trivia: "浜名湖はうなぎ養殖の発祥の地と言われます。今も「浜名湖うなぎ」はブランドとして人気があります。" },
  /* ===== 愛知県 ===== */
  { id: "aichi-nagoyajo", pref: "aichi", name: "名古屋城", emoji: "🏯", kind: "place", rare: true, trivia: "徳川家康が築いた城で、天守の屋根には金のしゃちほこが輝いています。金のしゃちほこは名古屋のシンボルです。" },
  { id: "aichi-misokatsu", pref: "aichi", name: "味噌カツ", emoji: "🥘", kind: "food", rare: false, trivia: "とんかつに、八丁味噌の甘辛いタレをかけた名古屋めしです。愛知県は赤味噌の文化が根付いています。" },
  { id: "aichi-car", pref: "aichi", name: "自動車", emoji: "🚗", kind: "place", rare: false, trivia: "愛知県は自動車の生産が日本一さかんで、トヨタ自動車の本社がある豊田市を中心に、関連工場が集まっています。" },
  /* ===== 三重県 ===== */
  { id: "mie-isejingu", pref: "mie", name: "伊勢神宮", emoji: "⛩️", kind: "place", rare: true, trivia: "天照大御神をまつる、日本を代表する神社です。20年に一度、社殿を建て替える「式年遷宮」が1,300年以上続いています。" },
  { id: "mie-shinju", pref: "mie", name: "真珠", emoji: "🦪", kind: "nature", rare: false, trivia: "英虞湾では真珠の養殖がさかんです。御木本幸吉が世界で初めて真珠の養殖に成功した場所として知られます。" },
  { id: "mie-matsusaka", pref: "mie", name: "松阪牛", emoji: "🥩", kind: "food", rare: false, trivia: "三重県松阪地方のブランド牛で、きめ細かい霜降りが特徴です。日本を代表する高級和牛の一つです。" },
  /* ===== 滋賀県 ===== */
  { id: "shiga-biwako", pref: "shiga", name: "琵琶湖", emoji: "💧", kind: "nature", rare: true, trivia: "日本一大きな湖で、滋賀県の面積の約6分の1を占めます。近畿の約1,400万人の飲み水を支える「水がめ」です。" },
  { id: "shiga-hikonejo", pref: "shiga", name: "彦根城", emoji: "🏯", kind: "place", rare: false, trivia: "江戸時代の天守が残る国宝の城です。彦根市のキャラクター「ひこにゃん」でも有名になりました。" },
  { id: "shiga-omimai", pref: "shiga", name: "近江米", emoji: "🌾", kind: "food", rare: false, trivia: "琵琶湖の周りの平地では、湖の水を使った米作りがさかんです。「近江米」は関西で人気のブランド米です。" },
  /* ===== 京都府 ===== */
  { id: "kyoto-kinkakuji", pref: "kyoto", name: "金閣寺", emoji: "🏯", kind: "place", rare: true, trivia: "正式には鹿苑寺といい、金箔がはられた舎利殿が池に映る姿が有名です。室町幕府の足利義満が建てました。" },
  { id: "kyoto-kiyomizu", pref: "kyoto", name: "清水寺", emoji: "⛩️", kind: "place", rare: false, trivia: "「清水の舞台」で知られるお寺です。舞台は釘を使わず、木を組み合わせて作られています。世界遺産に登録されています。" },
  { id: "kyoto-yatsuhashi", pref: "kyoto", name: "八ツ橋", emoji: "🍡", kind: "food", rare: false, trivia: "ニッキ（シナモン）の香りがする、京都を代表する和菓子です。焼いたものと、生八ツ橋（あんこを包んだもの）があります。" },
  /* ===== 大阪府 ===== */
  { id: "osaka-takoyaki", pref: "osaka", name: "たこ焼き", emoji: "🐙", kind: "food", rare: true, trivia: "大阪発祥の粉もん料理です。「粉もん文化」は、昔、大阪が米や小麦粉の集まる商業の中心だったことと関係しています。" },
  { id: "osaka-osakajo", pref: "osaka", name: "大阪城", emoji: "🏯", kind: "place", rare: false, trivia: "豊臣秀吉が築いた城です。今の天守は昭和に再建されたもので、中は博物館になっています。" },
  { id: "osaka-dotonbori", pref: "osaka", name: "道頓堀", emoji: "🏃", kind: "place", rare: false, trivia: "大阪ミナミの繁華街で、グリコのランナーの看板が有名です。くいだおれの町・大阪の中心地です。" },
  /* ===== 兵庫県 ===== */
  { id: "hyogo-himejijo", pref: "hyogo", name: "姫路城", emoji: "🏯", kind: "place", rare: true, trivia: "白い壁が美しく「白鷺城」と呼ばれる世界遺産です。江戸時代の天守がそのまま残る、日本を代表する名城です。" },
  { id: "hyogo-kobeport", pref: "hyogo", name: "神戸港", emoji: "🚢", kind: "place", rare: false, trivia: "横浜港とともに開港した貿易港です。神戸ポートタワーとメリケンパークが港のシンボルになっています。" },
  { id: "hyogo-arima", pref: "hyogo", name: "有馬温泉", emoji: "♨️", kind: "place", rare: false, trivia: "日本三古湯の一つに数えられる古い温泉です。金色に濁る「金泉」と、無色の「銀泉」の2種類の湯が楽しめます。" },
  /* ===== 奈良県 ===== */
  { id: "nara-shika", pref: "nara", name: "奈良の鹿", emoji: "🦌", kind: "nature", rare: true, trivia: "奈良公園の鹿は、春日大社の神の使いとして大切に守られてきた国の天然記念物です。約1,300頭が暮らしています。" },
  { id: "nara-daibutsu", pref: "nara", name: "東大寺大仏", emoji: "🗿", kind: "place", rare: false, trivia: "奈良時代に聖武天皇の命令で作られた、高さ約15mの大仏です。大仏殿は世界最大級の木造建築として知られます。" },
  { id: "nara-kakinohazushi", pref: "nara", name: "柿の葉寿司", emoji: "🍣", kind: "food", rare: false, trivia: "塩漬けにした鯖や鮭の寿司を、柿の葉で包んだ奈良の郷土料理です。柿の葉には食べ物を守る働きがあります。" },
  /* ===== 和歌山県 ===== */
  { id: "wakayama-mikan", pref: "wakayama", name: "みかん", emoji: "🍊", kind: "food", rare: true, trivia: "和歌山県は温州みかんの生産量が日本一です。有田地方では、山の斜面に段々畑を作ってみかんを育てています。" },
  { id: "wakayama-kumano", pref: "wakayama", name: "熊野古道", emoji: "🥾", kind: "place", rare: false, trivia: "熊野三山へ続く参詣道で、世界遺産です。石畳の道が山の中に残り、世界中から歩きに来る人がいます。" },
  { id: "wakayama-panda", pref: "wakayama", name: "パンダ", emoji: "🐼", kind: "place", rare: false, trivia: "白浜町のアドベンチャーワールドでは、ジャイアントパンダの繁殖で多くの赤ちゃんが生まれました。" },
  /* ===== 鳥取県 ===== */
  { id: "tottori-sakyu", pref: "tottori", name: "鳥取砂丘", emoji: "🏜️", kind: "nature", rare: true, trivia: "日本最大級の砂丘で、長さ約16kmあります。千代川が運んだ砂が、日本海からの強い風で積み上げられてできました。ラクダに乗ることもできます。" },
  { id: "tottori-nashi", pref: "tottori", name: "二十世紀梨", emoji: "🍐", kind: "food", rare: false, trivia: "鳥取県は二十世紀梨の生産の中心地です。みずみずしくシャリッとした食感が特徴で、「鳥取砂丘」と並ぶ県の名物です。" },
  /* ===== 島根県 ===== */
  { id: "shimane-izumo", pref: "shimane", name: "出雲大社", emoji: "⛩️", kind: "place", rare: true, trivia: "縁結びの神様として知られる神社です。神楽殿の大しめ縄は日本最大級の大きさです。旧暦10月は「神在月」と呼ばれます。" },
  { id: "shimane-shijimi", pref: "shimane", name: "宍道湖のしじみ", emoji: "🦪", kind: "food", rare: false, trivia: "宍道湖は海水と淡水が混ざる汽水湖で、ヤマトシジミの漁がさかんです。宍道湖のしじみは味噌汁の具として人気です。" },
  /* ===== 岡山県 ===== */
  { id: "okayama-hakuto", pref: "okayama", name: "白桃", emoji: "🍑", kind: "food", rare: false, trivia: "岡山県は白桃の産地で、「清水白桃」が有名です。一つずつ袋をかけて丁寧に育てられ、「桃太郎」の伝説の地としても知られます。" },
  { id: "okayama-muscat", pref: "okayama", name: "マスカット", emoji: "🍇", kind: "food", rare: false, trivia: "岡山県はマスカット・オブ・アレキサンドリアの生産量が日本一です。晴れの日が多い「晴れの国」の気候が果物作りに向いています。" },
  { id: "okayama-korakuen", pref: "okayama", name: "後楽園", emoji: "🌸", kind: "place", rare: true, trivia: "岡山市にある日本三名園の一つです。岡山藩主が作った広い庭園で、岡山城と月見橋で結ばれています。" },
  /* ===== 広島県 ===== */
  { id: "hiroshima-itsukushima", pref: "hiroshima", name: "厳島神社", emoji: "⛩️", kind: "place", rare: true, trivia: "宮島にある、海に浮かぶように建つ神社で、世界遺産です。朱色の大鳥居が海に立ち、日本三景の一つに数えられます。" },
  { id: "hiroshima-kaki", pref: "hiroshima", name: "かき", emoji: "🦪", kind: "food", rare: false, trivia: "広島県はかきの生産量が日本一です。広島湾では、いかだに かきを吊るして育てる養殖がさかんです。" },
  { id: "hiroshima-momiji", pref: "hiroshima", name: "もみじ饅頭", emoji: "🍁", kind: "food", rare: false, trivia: "宮島の名物で、もみじの形をしたカステラ生地にあんこが入っています。揚げた「揚げもみじ」も人気です。" },
  /* ===== 山口県 ===== */
  { id: "yamaguchi-fugu", pref: "yamaguchi", name: "ふぐ", emoji: "🐡", kind: "food", rare: true, trivia: "下関市はふぐの水揚げと取引の中心地です。山口では縁起をかついで「ふく」と呼ぶこともあります。調理には専門の資格が必要です。" },
  { id: "yamaguchi-akiyoshidai", pref: "yamaguchi", name: "秋吉台", emoji: "🌿", kind: "nature", rare: false, trivia: "日本最大級のカルスト台地で、草原に白い石灰岩が点々と見られます。地下には大きな鍾乳洞「秋芳洞」があります。" },
  { id: "yamaguchi-kintaikyo", pref: "yamaguchi", name: "錦帯橋", emoji: "🌉", kind: "place", rare: false, trivia: "岩国市にある、5つのアーチが連なる木造の橋です。江戸時代に作られ、釘をほとんど使わない精巧な造りで知られます。" },
  /* ===== 徳島県 ===== */
  { id: "tokushima-awaodori", pref: "tokushima", name: "阿波おどり", emoji: "💃", kind: "place", rare: true, trivia: "約400年の歴史がある徳島の盆踊りです。「踊る阿呆に見る阿呆」という言葉と、手と足を前に出す独特の動きが有名です。" },
  { id: "tokushima-sudachi", pref: "tokushima", name: "すだち", emoji: "🍋", kind: "food", rare: false, trivia: "すだちは徳島の特産で、生産量のほとんどを徳島県が占めます。爽やかな香りと酸味で、焼き魚などの薬味に使われます。" },
  { id: "tokushima-uzushio", pref: "tokushima", name: "鳴門の渦潮", emoji: "🌀", kind: "nature", rare: false, trivia: "鳴門海峡で発生する大きな渦です。潮の満ち引きの速さの違いで生まれ、大きなものは直径20mにもなります。" },
  /* ===== 香川県 ===== */
  { id: "kagawa-udon", pref: "kagawa", name: "さぬきうどん", emoji: "🍜", kind: "food", rare: true, trivia: "香川県はうどんの生産・消費が日本有数で、「うどん県」と自ら名乗っています。コシの強さが特徴で、雨が少なく小麦が育ちやすい気候と関係しています。" },
  { id: "kagawa-konpira", pref: "kagawa", name: "金刀比羅宮", emoji: "⛩️", kind: "place", rare: false, trivia: "「こんぴらさん」と親しまれる、海の神様をまつる神社です。本宮まで785段の石段があり、参道にはうどん店が並んでいます。" },
  /* ===== 愛媛県 ===== */
  { id: "ehime-iyokan", pref: "ehime", name: "伊予柑", emoji: "🍊", kind: "food", rare: true, trivia: "愛媛県は柑橘類の生産がさかんで、「伊予柑」は県を代表する品種です。温暖で日照の多い瀬戸内の気候が栽培に向いています。" },
  { id: "ehime-dogo", pref: "ehime", name: "道後温泉", emoji: "♨️", kind: "place", rare: false, trivia: "約3,000年の歴史があると言われる、日本最古級の温泉です。道後温泉本館は夏目漱石の小説『坊っちゃん』にも登場します。" },
  { id: "ehime-matsuyamajo", pref: "ehime", name: "松山城", emoji: "🏯", kind: "place", rare: false, trivia: "山の上に建つ、江戸時代の天守が残る城です。現存12天守の一つで、松山市のシンボルになっています。" },
  /* ===== 高知県 ===== */
  { id: "kochi-katsuo", pref: "kochi", name: "かつお", emoji: "🐟", kind: "food", rare: true, trivia: "高知は「かつおのたたき」で有名です。黒潮に乗って来るかつおを一本釣りで獲る漁が伝統で、県民の消費量も多い県です。" },
  { id: "kochi-shimanto", pref: "kochi", name: "四万十川", emoji: "🌊", kind: "nature", rare: false, trivia: "「日本最後の清流」と呼ばれる川です。増水すると水面下に沈む「沈下橋」が名物で、自然と共に暮らす工夫が残っています。" },
  { id: "kochi-yosakoi", pref: "kochi", name: "よさこい祭り", emoji: "🎆", kind: "place", rare: false, trivia: "鳴子を鳴らしながら踊る高知の夏祭りです。その踊りは全国に広がり、各地で「よさこい」の祭りが開かれています。" },
  /* ===== 福岡県 ===== */
  { id: "fukuoka-mentaiko", pref: "fukuoka", name: "明太子", emoji: "🌶️", kind: "food", rare: false, trivia: "スケトウダラの卵を唐辛子などで漬けた福岡の名物です。博多の食文化を代表する味として全国に広まりました。" },
  { id: "fukuoka-tonkotsu", pref: "fukuoka", name: "とんこつラーメン", emoji: "🍜", kind: "food", rare: false, trivia: "豚骨を煮込んだ白濁スープと細麺が特徴です。麺の替え玉をする「替玉」システムは博多発祥と言われます。" },
  { id: "fukuoka-dazaifu", pref: "fukuoka", name: "太宰府天満宮", emoji: "⛩️", kind: "place", rare: true, trivia: "学問の神様・菅原道真をまつる神社で、受験生がたくさん訪れます。参道の「梅ヶ枝餅」が名物です。" },
  /* ===== 佐賀県 ===== */
  { id: "saga-arita", pref: "saga", name: "有田焼", emoji: "🏺", kind: "place", rare: false, trivia: "有田町は日本で初めて磁器が作られた場所です。400年の歴史があり、美しい絵付けの器が世界に輸出されました。" },
  { id: "saga-nori", pref: "saga", name: "有明海の海苔", emoji: "🍙", kind: "food", rare: false, trivia: "有明海は干満の差が大きく、海苔の養殖がさかんです。佐賀県産の海苔は生産量・品質ともに日本を代表します。" },
  /* ===== 長崎県 ===== */
  { id: "nagasaki-castella", pref: "nagasaki", name: "カステラ", emoji: "🍰", kind: "food", rare: true, trivia: "ポルトガルから伝わった南蛮菓子が、長崎で独自に発展しました。鎖国時代も長崎は海外との窓口でした。" },
  { id: "nagasaki-champon", pref: "nagasaki", name: "ちゃんぽん", emoji: "🍜", kind: "food", rare: false, trivia: "太い麺に野菜や魚介がたっぷりのった長崎の麺料理です。中国から来た料理人が、留学生のために作ったのが始まりと言われます。" },
  { id: "nagasaki-huistenbosch", pref: "nagasaki", name: "ハウステンボス", emoji: "🌷", kind: "place", rare: false, trivia: "佐世保市にある、オランダの町並みを再現したテーマパークです。チューリップの季節には花畑が見事です。" },
  /* ===== 熊本県 ===== */
  { id: "kumamoto-aso", pref: "kumamoto", name: "阿蘇山", emoji: "🌋", kind: "nature", rare: true, trivia: "世界有数の大きなカルデラを持つ活火山です。カルデラの中には町や田畑があり、約5万人が暮らしています。" },
  { id: "kumamoto-kumamotojo", pref: "kumamoto", name: "熊本城", emoji: "🏯", kind: "place", rare: false, trivia: "加藤清正が築いた名城で、石垣の美しさで知られます。2016年の地震で被害を受け、復旧工事が進められています。" },
  { id: "kumamoto-suika", pref: "kumamoto", name: "すいか", emoji: "🍉", kind: "food", rare: false, trivia: "熊本県はすいかの生産量が日本一です。植木町などが産地で、春から初夏にかけて出荷されます。" },
  /* ===== 大分県 ===== */
  { id: "oita-beppu", pref: "oita", name: "別府温泉", emoji: "♨️", kind: "place", rare: true, trivia: "別府市は源泉の数と湧き出るお湯の量が日本一の温泉地です。町中のあちこちから湯気が立ちのぼります。" },
  { id: "oita-sekiaji", pref: "oita", name: "関あじ・関さば", emoji: "🐟", kind: "food", rare: false, trivia: "佐賀関で一本釣りされる高級ブランド魚です。豊予海峡の速い潮で育ち、身が引き締まっています。" },
  { id: "oita-yufuin", pref: "oita", name: "湯布院", emoji: "🏞️", kind: "place", rare: false, trivia: "由布岳のふもとにある温泉地です。金鱗湖や湯の坪街道が観光客に人気で、のどかな田園風景が残ります。" },
  /* ===== 宮崎県 ===== */
  { id: "miyazaki-mango", pref: "miyazaki", name: "マンゴー", emoji: "🥭", kind: "food", rare: true, trivia: "宮崎県は完熟マンゴーの産地で、「太陽のタマゴ」というブランドが有名です。温暖で日照時間の長い気候を生かした栽培です。" },
  { id: "miyazaki-chickennanban", pref: "miyazaki", name: "チキン南蛮", emoji: "🍗", kind: "food", rare: false, trivia: "甘酢とタルタルソースをかけた鶏の唐揚げで、延岡市が発祥の地です。今では全国の定食の定番になりました。" },
  { id: "miyazaki-takachiho", pref: "miyazaki", name: "高千穂峡", emoji: "🏞️", kind: "nature", rare: false, trivia: "阿蘇山の噴火で流れ出た溶岩を川が削ってできた峡谷です。真名井の滝と貸しボートの景色が有名です。" },
  /* ===== 鹿児島県 ===== */
  { id: "kagoshima-sakurajima", pref: "kagoshima", name: "桜島", emoji: "🌋", kind: "nature", rare: true, trivia: "鹿児島湾に浮かぶ活火山です。1914年の大噴火では、流れ出た溶岩で島と大隅半島が陸続きになりました。今も噴煙を上げています。" },
  { id: "kagoshima-satsumaimo", pref: "kagoshima", name: "さつまいも", emoji: "🍠", kind: "food", rare: false, trivia: "さつまいもの名前は、薩摩（今の鹿児島県）から広まったことに由来します。シラス台地の水はけのよい土地が栽培に向いています。" },
  { id: "kagoshima-kurobuta", pref: "kagoshima", name: "黒豚", emoji: "🐖", kind: "food", rare: false, trivia: "「かごしま黒豚」は、バークシャー種の豚で、肉の甘みが特徴です。さつまいもを食べて育つこともあります。" },
  /* ===== 沖縄県 ===== */
  { id: "okinawa-shurijo", pref: "okinawa", name: "首里城", emoji: "🏯", kind: "place", rare: true, trivia: "琉球王国の王の城で、世界遺産です。中国や日本の影響を受けた独特の建築で、赤い瓦が特徴です。2019年の火災の後、復元が進められています。" },
  { id: "okinawa-sango", pref: "okinawa", name: "サンゴ礁の海", emoji: "🪸", kind: "nature", rare: false, trivia: "沖縄の周りの温かい海にはサンゴ礁が広がり、色とりどりの魚が暮らしています。サンゴは小さな生き物の集まりです。" },
  { id: "okinawa-goya", pref: "okinawa", name: "ゴーヤー", emoji: "🥒", kind: "food", rare: false, trivia: "苦みのある瓜で、沖縄料理「ゴーヤーチャンプルー」に使われます。暑い夏を乗り切る栄養が豊富です。" }
];

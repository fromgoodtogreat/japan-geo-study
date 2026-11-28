/* ============================================================
   にほんちず探検隊！ クイズデータ前半 (quiz_data_1.js)
   セット1〜10（全100問）
   - セット1〜5  : 都道府県・県庁所在地・形クイズ（ジャンル pref）
   - セット6〜10 : 山脈・川・湖・平野・盆地（ジャンル terrain）
   問題の形式：
   { q: 問題文, choices: [選択肢×4], answer: 正解の番号(0〜3),
     explanation: やさしい解説, region: シール獲得用の地方ID,
     visual: null
           | { type: "silhouette", pref: 都道府県ID }
           | { type: "terrainPin", region: 地方ID, terrain: 地形ID } }
   ============================================================ */

/* 都道府県シルエット（簡略化した形。viewBox 0 0 200 200 の多角形） */
const SILHOUETTES = {
  hokkaido: { paths: [[[95, 12], [150, 25], [182, 60], [178, 108], [140, 132], [150, 168], [108, 158], [72, 182], [52, 128], [18, 92], [28, 42], [58, 20]]], hole: null },
  aomori:   { paths: [[[18, 66], [62, 44], [92, 58], [112, 22], [148, 30], [142, 66], [168, 92], [128, 108], [116, 152], [58, 152], [44, 112], [14, 96]]], hole: null },
  akita:    { paths: [[[72, 14], [138, 20], [144, 105], [140, 186], [72, 186], [62, 112], [24, 96], [58, 78], [64, 40]]], hole: null },
  iwate:    { paths: [[[52, 14], [148, 20], [166, 98], [150, 186], [60, 180], [34, 100]]], hole: null },
  chiba:    { paths: [[[84, 10], [128, 24], [140, 78], [122, 148], [96, 190], [70, 142], [58, 72], [64, 30]]], hole: null },
  niigata:  { paths: [[[42, 18], [112, 32], [168, 78], [152, 128], [92, 118], [104, 168], [46, 152], [28, 82]], [[30, 58], [58, 48], [72, 64], [52, 84], [28, 74]]], hole: null },
  shizuoka: { paths: [[[14, 72], [78, 46], [148, 54], [186, 84], [142, 106], [152, 162], [120, 186], [104, 120], [40, 112], [10, 96]]], hole: null },
  shiga:    { paths: [[[58, 14], [140, 24], [162, 88], [142, 172], [68, 182], [34, 102], [38, 44]]], hole: [[84, 44], [122, 50], [128, 98], [102, 142], [78, 100], [76, 62]] },
  hyogo:    { paths: [[[38, 18], [128, 14], [162, 58], [142, 132], [78, 152], [34, 100]], [[92, 158], [120, 164], [116, 196], [90, 186]]], hole: null },
  yamaguchi:{ paths: [[[14, 58], [78, 38], [148, 54], [182, 94], [142, 142], [68, 152], [24, 114]]], hole: null },
  nagasaki: { paths: [[[58, 14], [108, 28], [100, 68], [148, 58], [172, 94], [132, 110], [142, 162], [96, 142], [72, 176], [44, 112], [18, 58], [30, 26]]], hole: null },
  kochi:    { paths: [[[10, 78], [58, 54], [118, 58], [186, 74], [182, 118], [120, 142], [48, 136], [14, 114]]], hole: null },
  kagoshima:{ paths: [[[28, 18], [88, 34], [94, 88], [118, 58], [158, 44], [172, 88], [142, 152], [110, 108], [80, 162], [54, 100], [18, 68]]], hole: null },
  okinawa:  { paths: [[[12, 92], [66, 74], [128, 62], [188, 72], [182, 94], [118, 102], [58, 108], [18, 104]]], hole: null },
  aichi:    { paths: [[[18, 58], [88, 38], [168, 54], [186, 100], [152, 114], [158, 162], [126, 130], [96, 166], [80, 118], [28, 126], [10, 94]]], hole: null }
};

const QUIZ_SETS_1 = [
  /* ================= セット1：都道府県の位置と名前①（北海道・東北・関東） ================= */
  {
    id: "set1", no: 1, genre: "pref",
    title: "都道府県の位置と名前①（北海道・東北・関東）",
    questions: [
      { q: "日本で一番面積が大きい都道府県はどこでしょう？", choices: ["岩手県", "北海道", "長野県", "福島県"], answer: 1, region: "hokkaido", visual: null,
        explanation: "北海道は日本の面積の約22％を占める、一番大きな都道府県です。2番目は岩手県です。" },
      { q: "本州の一番北にある県はどこでしょう？", choices: ["岩手県", "秋田県", "北海道", "青森県"], answer: 3, region: "tohoku", visual: null,
        explanation: "本州の一番北は青森県です。北海道は本州ではなく、津軽海峡をはさんだ北の大きな島です。" },
      { q: "津軽海峡をはさんで、北海道と向かい合っている県はどこでしょう？", choices: ["青森県", "岩手県", "秋田県", "宮城県"], answer: 0, region: "tohoku", visual: null,
        explanation: "青森県です。津軽海峡の下には青函トンネルが通っていて、北海道と本州がつながっています。" },
      { q: "次のうち、日本海に面している県はどれでしょう？", choices: ["宮城県", "岩手県", "秋田県", "福島県"], answer: 2, region: "tohoku", visual: null,
        explanation: "秋田県は日本海に面しています。岩手県・宮城県・福島県は太平洋に面しています。東北地方は、奥羽山脈をはさんで海の側が分かれます。" },
      { q: "東京都の東どなりにある県はどこでしょう？", choices: ["神奈川県", "埼玉県", "千葉県", "山梨県"], answer: 2, region: "kanto", visual: null,
        explanation: "千葉県です。東京都の北は埼玉県、南は神奈川県と向かい合っています。" },
      { q: "次のうち、海に面していない「内陸県」はどれでしょう？", choices: ["埼玉県", "千葉県", "茨城県", "神奈川県"], answer: 0, region: "kanto", visual: null,
        explanation: "埼玉県は海に面していない内陸県です。内陸県は全国で8県あります（栃木・群馬・埼玉・山梨・長野・岐阜・滋賀・奈良）。" },
      { q: "日本で一番人口が多い都道府県はどこでしょう？", choices: ["大阪府", "東京都", "神奈川県", "愛知県"], answer: 1, region: "kanto", visual: null,
        explanation: "東京都で、約1,400万人が暮らしています。2番目は神奈川県、3番目は大阪府です。" },
      { q: "房総半島がある県はどこでしょう？", choices: ["神奈川県", "静岡県", "茨城県", "千葉県"], answer: 3, region: "kanto", visual: null,
        explanation: "千葉県です。房総半島の東は太平洋、西は東京湾です。温暖な気候で花の栽培もさかんです。" },
      { q: "関東地方は「1都6県」です。次のうち、関東地方に入らないものはどれでしょう？", choices: ["栃木県", "山梨県", "群馬県", "茨城県"], answer: 1, region: "kanto", visual: null,
        explanation: "山梨県は中部地方です。関東地方は東京都・茨城県・栃木県・群馬県・埼玉県・千葉県・神奈川県の1都6県です。" },
      { q: "東北地方の県の数は何県でしょう？", choices: ["5県", "7県", "6県", "4県"], answer: 2, region: "tohoku", visual: null,
        explanation: "東北地方は青森・岩手・宮城・秋田・山形・福島の6県です。北海道地方は北海道だけです。" }
    ]
  },
  /* ================= セット2：都道府県の位置と名前②（中部・近畿・中国・四国・九州） ================= */
  {
    id: "set2", no: 2, genre: "pref",
    title: "都道府県の位置と名前②（中部・近畿・中国・四国・九州）",
    questions: [
      { q: "日本のほぼ真ん中にあり、海に面していない大きな県はどこでしょう？", choices: ["愛知県", "静岡県", "三重県", "長野県"], answer: 3, region: "chubu", visual: null,
        explanation: "長野県です。周りを山に囲まれた「山の県」で、8つの県と隣り合っています（日本で一番多い数です）。" },
      { q: "日本一大きな湖・琵琶湖がある県はどこでしょう？", choices: ["京都府", "滋賀県", "岐阜県", "福井県"], answer: 1, region: "kinki", visual: null,
        explanation: "滋賀県です。琵琶湖は滋賀県の面積の約6分の1を占めています。" },
      { q: "日本で一番面積が小さい県はどこでしょう？", choices: ["大阪府", "東京都", "香川県", "沖縄県"], answer: 2, region: "shikoku", visual: null,
        explanation: "香川県です。大阪府は2番目に小さい府県です。香川県は「うどん県」としても知られます。" },
      { q: "本州の一番西にある県はどこでしょう？", choices: ["広島県", "山口県", "島根県", "福岡県"], answer: 1, region: "chugoku", visual: null,
        explanation: "山口県です。山口県の下関市と福岡県の北九州市は、関門海峡をはさんで向かい合っています。福岡県は九州です。" },
      { q: "四国地方の県の数は何県でしょう？", choices: ["3県", "5県", "6県", "4県"], answer: 3, region: "shikoku", visual: null,
        explanation: "四国地方は徳島・香川・愛媛・高知の4県です。四国は日本の主な4つの島の中で一番小さい島です。" },
      { q: "九州で一番南にある県はどこでしょう（沖縄県をのぞく）？", choices: ["宮崎県", "鹿児島県", "熊本県", "大分県"], answer: 1, region: "kyushu", visual: null,
        explanation: "鹿児島県です。桜島や、屋久島・種子島などの島々でも知られます。" },
      { q: "日本の一番南西にあり、たくさんの島からできている県はどこでしょう？", choices: ["鹿児島県", "長崎県", "愛媛県", "沖縄県"], answer: 3, region: "kyushu", visual: null,
        explanation: "沖縄県です。大小約160の島々からできていて、県庁所在地は那覇市です。" },
      { q: "太平洋・日本海・オホーツク海の3つの海に面しているのはどこでしょう？", choices: ["北海道", "青森県", "岩手県", "秋田県"], answer: 0, region: "hokkaido", visual: null,
        explanation: "北海道です。東は太平洋、北はオホーツク海、西は日本海に面しています。" },
      { q: "近畿地方で、海に面していない県はどこでしょう？", choices: ["和歌山県", "奈良県", "兵庫県", "三重県"], answer: 1, region: "kinki", visual: null,
        explanation: "奈良県は近畿地方で唯一の内陸県です。周りを山に囲まれた盆地に奈良市があります。" },
      { q: "日本で一番人口が少ない県はどこでしょう？", choices: ["島根県", "高知県", "鳥取県", "秋田県"], answer: 2, region: "chugoku", visual: null,
        explanation: "鳥取県で、人口は約55万人です。2番目に少ないのは島根県です。" }
    ]
  },
  /* ================= セット3：都道府県の形シルエットクイズ ================= */
  {
    id: "set3", no: 3, genre: "pref",
    title: "都道府県の形シルエットクイズ",
    questions: [
      { q: "この形の都道府県はどこでしょう？", choices: ["青森県", "岩手県", "北海道", "秋田県"], answer: 2, region: "hokkaido", visual: { type: "silhouette", pref: "hokkaido" },
        explanation: "北海道です。大きなひし形のような形で、南西には渡島半島が突き出ています。" },
      { q: "この形の県はどこでしょう？", choices: ["青森県", "岩手県", "山形県", "宮城県"], answer: 0, region: "tohoku", visual: { type: "silhouette", pref: "aomori" },
        explanation: "青森県です。北東に斧のような形の下北半島が突き出ているのが目印です。" },
      { q: "この形の県はどこでしょう？", choices: ["鹿児島県", "宮崎県", "長崎県", "沖縄県"], answer: 3, region: "kyushu", visual: { type: "silhouette", pref: "okinawa" },
        explanation: "沖縄県の本島の形です。北東から南西へ細長くのびています（この絵は沖縄本島だけです）。" },
      { q: "この形の県はどこでしょう？", choices: ["茨城県", "千葉県", "神奈川県", "静岡県"], answer: 1, region: "kanto", visual: { type: "silhouette", pref: "chiba" },
        explanation: "千葉県です。南に房総半島が長くのびている形が目印です。" },
      { q: "この形の県はどこでしょう？", choices: ["福島県", "新潟県", "秋田県", "長野県"], answer: 1, region: "chubu", visual: { type: "silhouette", pref: "niigata" },
        explanation: "新潟県です。北東から南西へ斜めにのびる形で、北西には佐渡島があります。" },
      { q: "この形の県はどこでしょう？", choices: ["愛知県", "神奈川県", "静岡県", "山梨県"], answer: 2, region: "chubu", visual: { type: "silhouette", pref: "shizuoka" },
        explanation: "静岡県です。南東に伊豆半島が突き出ているのが目印です。" },
      { q: "この形の県はどこでしょう？ 真ん中に大きな湖があります。", choices: ["福井県", "岐阜県", "京都府", "滋賀県"], answer: 3, region: "kinki", visual: { type: "silhouette", pref: "shiga" },
        explanation: "滋賀県です。真ん中の大きな湖は琵琶湖で、県の面積の約6分の1を占めています。" },
      { q: "この形の県はどこでしょう？ 島が多く、形が複雑です。", choices: ["長崎県", "佐賀県", "熊本県", "大分県"], answer: 0, region: "kyushu", visual: { type: "silhouette", pref: "nagasaki" },
        explanation: "長崎県です。島の数が日本一多く、半島が入り組んだ複雑な形をしています。" },
      { q: "この形の県はどこでしょう？", choices: ["愛媛県", "徳島県", "高知県", "香川県"], answer: 2, region: "shikoku", visual: { type: "silhouette", pref: "kochi" },
        explanation: "高知県です。東西に長く、南側が太平洋に面しています。室戸岬と足摺岬が両端にあります。" },
      { q: "この形の県はどこでしょう？", choices: ["宮崎県", "熊本県", "鹿児島県", "大分県"], answer: 2, region: "kyushu", visual: { type: "silhouette", pref: "kagoshima" },
        explanation: "鹿児島県です。薩摩半島と大隅半島の間に鹿児島湾が深く入り込んでいるのが目印です。" }
    ]
  },
  /* ================= セット4：県庁所在地クイズ①（北海道・東北・関東・中部） ================= */
  {
    id: "set4", no: 4, genre: "pref",
    title: "県庁所在地クイズ①（北海道・東北・関東・中部）",
    questions: [
      { q: "北海道の道庁所在地はどこでしょう？", choices: ["函館市", "札幌市", "旭川市", "釧路市"], answer: 1, region: "hokkaido", visual: null,
        explanation: "札幌市です。北海道庁は「道庁」と呼びます。札幌市は人口約197万人の大都市です。" },
      { q: "青森県の県庁所在地はどこでしょう？", choices: ["弘前市", "八戸市", "青森市", "盛岡市"], answer: 2, region: "tohoku", visual: null,
        explanation: "青森市です。盛岡市は岩手県の県庁所在地なので、間違えないようにしましょう。" },
      { q: "宮城県の県庁所在地はどこでしょう？", choices: ["仙台市", "石巻市", "福島市", "秋田市"], answer: 0, region: "tohoku", visual: null,
        explanation: "仙台市です。東北地方で一番大きな都市で、「杜の都」と呼ばれます。" },
      { q: "茨城県の県庁所在地はどこでしょう？", choices: ["つくば市", "日立市", "宇都宮市", "水戸市"], answer: 3, region: "kanto", visual: null,
        explanation: "水戸市です。水戸は納豆と偕楽園で有名です。つくば市は研究学園都市です。" },
      { q: "栃木県の県庁所在地はどこでしょう？", choices: ["前橋市", "宇都宮市", "水戸市", "高崎市"], answer: 1, region: "kanto", visual: null,
        explanation: "宇都宮市です。餃子で有名な市です。前橋市は群馬県、水戸市は茨城県の県庁所在地です。" },
      { q: "群馬県の県庁所在地はどこでしょう？", choices: ["高崎市", "太田市", "前橋市", "伊勢崎市"], answer: 2, region: "kanto", visual: null,
        explanation: "前橋市です。人口が多い高崎市と間違えやすいので注意しましょう。新幹線の駅があるのは高崎市です。" },
      { q: "千葉県の県庁所在地はどこでしょう？", choices: ["千葉市", "船橋市", "柏市", "市川市"], answer: 0, region: "kanto", visual: null,
        explanation: "千葉市です。船橋市は千葉市より人口が多い時期もありましたが、県庁所在地は千葉市です。" },
      { q: "神奈川県の県庁所在地はどこでしょう？", choices: ["川崎市", "鎌倉市", "相模原市", "横浜市"], answer: 3, region: "kanto", visual: null,
        explanation: "横浜市です。人口は日本で一番多い市（約377万人）です。" },
      { q: "新潟県の県庁所在地はどこでしょう？", choices: ["長岡市", "新潟市", "上越市", "富山市"], answer: 1, region: "chubu", visual: null,
        explanation: "新潟市です。本州の日本海側で一番大きな都市です。富山市は富山県の県庁所在地です。" },
      { q: "石川県の県庁所在地はどこでしょう？", choices: ["富山市", "福井市", "金沢市", "小松市"], answer: 2, region: "chubu", visual: null,
        explanation: "金沢市です。兼六園や金箔で有名です。北陸の県庁所在地は、富山県＝富山市、石川県＝金沢市、福井県＝福井市です。" }
    ]
  },
  /* ================= セット5：県庁所在地クイズ②（近畿・中国・四国・九州） ================= */
  {
    id: "set5", no: 5, genre: "pref",
    title: "県庁所在地クイズ②（近畿・中国・四国・九州）",
    questions: [
      { q: "三重県の県庁所在地はどこでしょう？", choices: ["伊勢市", "四日市市", "津市", "松阪市"], answer: 2, region: "kinki", visual: null,
        explanation: "津市です。「つ」と読む、日本で一番短い名前の市（1文字）です。" },
      { q: "滋賀県の県庁所在地はどこでしょう？", choices: ["大津市", "彦根市", "草津市", "京都市"], answer: 0, region: "kinki", visual: null,
        explanation: "大津市です。琵琶湖の南西にある市で、昔は都が置かれたこともあります。" },
      { q: "兵庫県の県庁所在地はどこでしょう？", choices: ["姫路市", "神戸市", "西宮市", "明石市"], answer: 1, region: "kinki", visual: null,
        explanation: "神戸市です。姫路市には世界遺産の姫路城がありますが、県庁所在地は神戸市です。" },
      { q: "鳥取県の県庁所在地はどこでしょう？", choices: ["米子市", "松江市", "倉吉市", "鳥取市"], answer: 3, region: "chugoku", visual: null,
        explanation: "鳥取市です。松江市は島根県の県庁所在地です。中国地方の2つの県は山陰側で隣り合っています。" },
      { q: "島根県の県庁所在地はどこでしょう？", choices: ["出雲市", "松江市", "鳥取市", "浜田市"], answer: 1, region: "chugoku", visual: null,
        explanation: "松江市です。宍道湖のほとりにあり、松江城があります。愛媛県の「松山市」と読み方が似ているので注意しましょう。" },
      { q: "香川県の県庁所在地はどこでしょう？", choices: ["丸亀市", "徳島市", "高松市", "松山市"], answer: 2, region: "shikoku", visual: null,
        explanation: "高松市です。四国の玄関口で、岡山県と瀬戸大橋でつながっています。" },
      { q: "愛媛県の県庁所在地はどこでしょう？", choices: ["松山市", "今治市", "高知市", "新居浜市"], answer: 0, region: "shikoku", visual: null,
        explanation: "松山市です。道後温泉と松山城で有名です。島根県の「松江市」と区別しましょう。" },
      { q: "山梨県の県庁所在地はどこでしょう？", choices: ["山梨市", "甲斐市", "甲府市", "富士吉田市"], answer: 2, region: "chubu", visual: null,
        explanation: "甲府市です。県名の「山梨」と市の名前が違う県庁所在地の代表例です。武田信玄の躑躅ヶ崎館跡があります。" },
      { q: "沖縄県の県庁所在地はどこでしょう？", choices: ["沖縄市", "名護市", "那覇市", "石垣市"], answer: 2, region: "kyushu", visual: null,
        explanation: "那覇市です。首里城は那覇市にあります。沖縄市は別の市なので注意しましょう。" },
      { q: "県の名前と県庁所在地の名前が同じ組み合わせはどれでしょう？", choices: ["宮城県と宮城市", "福岡県と北九州市", "熊本県と八代市", "鹿児島県と鹿児島市"], answer: 3, region: "kyushu", visual: null,
        explanation: "鹿児島県と鹿児島市です。宮城市という市はありません（宮城県は仙台市）。福岡県は福岡市、熊本県は熊本市が県庁所在地です。" }
    ]
  },
  /* ================= セット6：山脈・山のクイズ ================= */
  {
    id: "set6", no: 6, genre: "terrain",
    title: "山脈・山のクイズ",
    questions: [
      { q: "日本で一番高い山はどこでしょう？", choices: ["北岳", "富士山", "槍ヶ岳", "白山"], answer: 1, region: "chubu", visual: null,
        explanation: "富士山で、標高は3,776mです。2番目は南アルプスの北岳（3,193m）です。" },
      { q: "東北地方の真ん中を南北にのびる、日本で一番長い山脈はどれでしょう？", choices: ["日本アルプス", "中国山地", "奥羽山脈", "四国山地"], answer: 2, region: "tohoku", visual: null,
        explanation: "奥羽山脈で、長さは約500kmです。この山脈をはさんで、太平洋側と日本海側で気候が大きく変わります。" },
      { q: "「北アルプス」と呼ばれる山脈はどれでしょう？", choices: ["飛騨山脈", "木曽山脈", "赤石山脈", "奥羽山脈"], answer: 0, region: "chubu", visual: null,
        explanation: "飛騨山脈です。槍ヶ岳や穂高岳など、3,000m級の険しい山が集まっています。" },
      { q: "「南アルプス」と呼ばれる山脈はどれでしょう？", choices: ["飛騨山脈", "木曽山脈", "紀伊山地", "赤石山脈"], answer: 3, region: "chubu", visual: null,
        explanation: "赤石山脈です。日本で2番目に高い北岳（3,193m）があります。中央アルプスは木曽山脈です。" },
      { q: "「中央アルプス」＝木曽山脈は、主に何県にあるでしょう？", choices: ["山梨県", "長野県", "静岡県", "岐阜県"], answer: 1, region: "chubu", visual: null,
        explanation: "長野県です。日本アルプスの3つの山脈（飛騨・木曽・赤石）は、長野県を中心に連なっています。" },
      { q: "西日本で一番高い山はどれでしょう？", choices: ["剣山", "大山", "石鎚山", "阿蘇山"], answer: 2, region: "shikoku", visual: null,
        explanation: "愛媛県の石鎚山で、標高1,982mです。四国では2番目に高い剣山（徳島県、1,955m）と並ぶ名山です。" },
      { q: "中国地方で一番高い山はどれでしょう？", choices: ["大山", "氷ノ山", "比婆山", "道後山"], answer: 0, region: "chugoku", visual: null,
        explanation: "鳥取県の大山で、標高1,729mです。見る方向によって富士山のように見えるので「伯耆富士」とも呼ばれます。" },
      { q: "北海道の真ん中にあり、「北海道の屋根」と呼ばれる山の集まりはどれでしょう？", choices: ["日高山脈", "大雪山系", "北見山地", "夕張山地"], answer: 1, region: "hokkaido", visual: null,
        explanation: "大雪山系です。北海道で一番高い旭岳（2,291m）を含む山々の集まりです。" },
      { q: "世界でも有数の大きなカルデラ（くぼ地）がある、熊本県の火山はどれでしょう？", choices: ["雲仙岳", "桜島", "霧島山", "阿蘇山"], answer: 3, region: "kyushu", visual: null,
        explanation: "阿蘇山です。カルデラの中には町や田畑があり、約5万人が暮らしています。" },
      { q: "「西の富士、東の〇〇」と並び称される、茨城県の山はどれでしょう？", choices: ["男体山", "筑波山", "赤城山", "妙義山"], answer: 1, region: "kanto", visual: null,
        explanation: "筑波山です。標高は877mで、男体山と女体山の2つの峰があります。関東平野からよく見えます。" }
    ]
  },
  /* ================= セット7：川のクイズ ================= */
  {
    id: "set7", no: 7, genre: "terrain",
    title: "川のクイズ",
    questions: [
      { q: "日本で一番長い川はどれでしょう？", choices: ["利根川", "石狩川", "信濃川", "北上川"], answer: 2, region: "chubu", visual: null,
        explanation: "信濃川で、長さは367kmです。長野県では千曲川と名前が変わります。2番目は利根川（322km）です。" },
      { q: "流域面積（川が水を集める範囲の広さ）が日本一の川はどれでしょう？", choices: ["利根川", "信濃川", "石狩川", "淀川"], answer: 0, region: "kanto", visual: null,
        explanation: "利根川です。関東地方の1都5県にまたがる広い範囲から水を集めています。長さは日本2位です。" },
      { q: "「坂東太郎（ばんどうたろう）」という愛称で呼ばれる川はどれでしょう？", choices: ["信濃川", "鬼怒川", "荒川", "利根川"], answer: 3, region: "kanto", visual: null,
        explanation: "利根川です。「坂東」は昔の関東の呼び名で、関東一の大河という意味の愛称です。筑後川は「筑紫次郎」、四国の吉野川は「四国三郎」です。" },
      { q: "松尾芭蕉の句「五月雨を集めて早し」で詠まれた、山形県の川はどれでしょう？", choices: ["赤川", "最上川", "阿武隈川", "北上川"], answer: 1, region: "tohoku", visual: null,
        explanation: "最上川です。流域のほとんどが山形県内にあり、県を代表する川です。昔は米を運ぶ舟運で栄えました。" },
      { q: "北海道で一番長く、日本で3番目に長い川はどれでしょう？", choices: ["天塩川", "十勝川", "石狩川", "釧路川"], answer: 2, region: "hokkaido", visual: null,
        explanation: "石狩川で、長さは268kmです。大雪山系から流れ出し、石狩平野を潤して日本海に注ぎます。" },
      { q: "木曽川・長良川・揖斐川の3つの川を合わせて何と呼ぶでしょう？", choices: ["木曽三川", "濃尾三川", "三大河川", "木曽御三家"], answer: 0, region: "chubu", visual: null,
        explanation: "木曽三川（きそさんせん）です。濃尾平野を流れ、伊勢湾に注ぎます。昔は洪水が多く、治水の工夫が重ねられました。" },
      { q: "「四国三郎」という愛称で呼ばれる、四国最大の川はどれでしょう？", choices: ["四万十川", "吉野川", "仁淀川", "那賀川"], answer: 1, region: "shikoku", visual: null,
        explanation: "吉野川です。高知県の山地から徳島県へ流れます。昔はよく氾濫した「暴れ川」でもありました。" },
      { q: "「日本最後の清流」と呼ばれる、高知県の川はどれでしょう？", choices: ["吉野川", "仁淀川", "物部川", "四万十川"], answer: 3, region: "shikoku", visual: null,
        explanation: "四万十川です。大きなダムがなく、自然のままの流れが残っています。沈下橋が名物です。" },
      { q: "「筑紫次郎」という愛称で呼ばれる、九州最大の川はどれでしょう？", choices: ["筑後川", "球磨川", "大淀川", "白川"], answer: 0, region: "kyushu", visual: null,
        explanation: "筑後川です。大分県・熊本県の山地から流れ、筑紫平野を通って有明海に注ぎます。" },
      { q: "諏訪湖から流れ出し、「暴れ天竜」と呼ばれた川はどれでしょう？", choices: ["木曽川", "天竜川", "大井川", "富士川"], answer: 1, region: "chubu", visual: null,
        explanation: "天竜川です。長野県から静岡県へ南に流れ、遠州灘に注ぎます。流れが速く、昔は洪水の多い川でした。" }
    ]
  },
  /* ================= セット8：湖と平野のクイズ ================= */
  {
    id: "set8", no: 8, genre: "terrain",
    title: "湖と平野のクイズ",
    questions: [
      { q: "日本で一番大きな湖はどれでしょう？", choices: ["霞ヶ浦", "琵琶湖", "猪苗代湖", "サロマ湖"], answer: 1, region: "kinki", visual: null,
        explanation: "琵琶湖です。面積は約670平方kmで、2番目に大きい霞ヶ浦の約4倍あります。" },
      { q: "日本で一番深い湖はどれでしょう？", choices: ["摩周湖", "支笏湖", "田沢湖", "琵琶湖"], answer: 2, region: "tohoku", visual: null,
        explanation: "秋田県の田沢湖で、深さは423mです。あまりに深いため、冬でも凍りません。" },
      { q: "日本で一番広い平野はどれでしょう？", choices: ["関東平野", "石狩平野", "越後平野", "濃尾平野"], answer: 0, region: "kanto", visual: null,
        explanation: "関東平野です。関東地方の大部分を占め、大都市が集まっています。表面は関東ローム層という赤土におおわれています。" },
      { q: "水の透明度が世界でも有数として知られる、北海道の湖はどれでしょう？", choices: ["洞爺湖", "支笏湖", "屈斜路湖", "摩周湖"], answer: 3, region: "hokkaido", visual: null,
        explanation: "摩周湖です。流れ込む川も流れ出る川もないカルデラ湖で、「霧の摩周湖」とも呼ばれます。" },
      { q: "コシヒカリの産地として知られる、新潟県の大きな平野はどれでしょう？", choices: ["関東平野", "越後平野", "庄内平野", "富山平野"], answer: 1, region: "chubu", visual: null,
        explanation: "越後平野です。信濃川と阿賀野川が運んだ土砂でできた平野で、日本有数の米どころです。" },
      { q: "木曽三川の下流に広がり、名古屋市がある平野はどれでしょう？", choices: ["岡崎平野", "越後平野", "濃尾平野", "渥美平野"], answer: 2, region: "chubu", visual: null,
        explanation: "濃尾平野です。西部の海抜の低い地域では、水害から集落を守る「輪中（わじゅう）」が作られました。" },
      { q: "じゃがいもや小麦の大規模な畑作がさかんな、北海道の平野はどれでしょう？", choices: ["石狩平野", "釧路湿原", "根釧台地", "十勝平野"], answer: 3, region: "hokkaido", visual: null,
        explanation: "十勝平野です。まっすぐな道路と広大な畑が特徴で、畑作と酪農が組み合わさっています。" },
      { q: "雨が少なく、「ため池」が日本で一番多いことで知られる香川県の平野はどれでしょう？", choices: ["讃岐平野", "徳島平野", "松山平野", "高知平野"], answer: 0, region: "shikoku", visual: null,
        explanation: "讃岐平野です。瀬戸内側は雨が少ないため、水をためる池がたくさん作られました。満濃池は日本最大級のため池です。" },
      { q: "仙台市があり、おいしいブランド米の産地として知られる宮城県の平野はどれでしょう？", choices: ["庄内平野", "仙台平野", "津軽平野", "秋田平野"], answer: 1, region: "tohoku", visual: null,
        explanation: "仙台平野です。北上川と阿武隈川の間に広がり、「ひとめぼれ」や「ササニシキ」の産地です。" },
      { q: "九州で一番広い平野はどれでしょう？", choices: ["熊本平野", "宮崎平野", "筑紫平野", "肝属平野"], answer: 2, region: "kyushu", visual: null,
        explanation: "筑紫平野です。筑後川の下流に広がり、有明海の干拓地と合わせて九州最大の穀倉地帯になっています。" }
    ]
  },
  /* ================= セット9：盆地・台地・いろいろな地形 ================= */
  {
    id: "set9", no: 9, genre: "terrain",
    title: "盆地・台地・いろいろな地形",
    questions: [
      { q: "ぶどうやももの栽培がさかんな、山梨県の盆地はどれでしょう？", choices: ["甲府盆地", "松本盆地", "諏訪盆地", "近江盆地"], answer: 0, region: "chubu", visual: null,
        explanation: "甲府盆地です。盆地は昼と夜の気温差が大きく、日照も長いため、果物栽培に向いています。" },
      { q: "三方を山に囲まれ、夏は蒸し暑く冬は底冷えすることで知られる、京都市がある盆地はどれでしょう？", choices: ["奈良盆地", "近江盆地", "京都盆地", "甲府盆地"], answer: 2, region: "kinki", visual: null,
        explanation: "京都盆地です。盆地の地形が、夏の暑さと冬の冷え込みを強めています。" },
      { q: "火山灰が積もってできた台地で、さつまいもの栽培がさかんな鹿児島県の地形はどれでしょう？", choices: ["根釧台地", "シラス台地", "牧ノ原台地", "武蔵野台地"], answer: 1, region: "kyushu", visual: null,
        explanation: "シラス台地です。シラスは水もちが悪い土なので、水が少なくても育つさつまいもが広まりました。" },
      { q: "千代川が運んだ砂が、日本海からの強い風で積み上げられてできた、日本最大級の砂の地形はどれでしょう？", choices: ["中田島砂丘", "吹上浜", "九十九里浜", "鳥取砂丘"], answer: 3, region: "chugoku", visual: null,
        explanation: "鳥取砂丘です。砂丘は、川が運んだ砂と海からの風が長い時間をかけて作った地形です。" },
      { q: "日本最大級のカルスト台地で、地下に大きな鍾乳洞・秋芳洞があるのはどれでしょう？", choices: ["秋吉台", "四国カルスト", "平尾台", "帝釈台"], answer: 0, region: "chugoku", visual: null,
        explanation: "山口県の秋吉台です。サンゴなどが積もってできた石灰岩が、雨水に少しずつ溶かされてできた地形です。" },
      { q: "地図の印（ピン）の山脈の名前はどれでしょう？", choices: ["北上山地", "奥羽山脈", "阿武隈山地", "飯豊山地"], answer: 1, region: "tohoku", visual: { type: "terrainPin", region: "tohoku", terrain: "ou-mountains" },
        explanation: "奥羽山脈です。東北地方の真ん中を南北にのび、太平洋側と日本海側を分けています。" },
      { q: "地図の印の湖の名前はどれでしょう？", choices: ["諏訪湖", "霞ヶ浦", "琵琶湖", "浜名湖"], answer: 2, region: "kinki", visual: { type: "terrainPin", region: "kinki", terrain: "biwa-lake" },
        explanation: "琵琶湖です。滋賀県の真ん中にあり、日本一大きな湖です。" },
      { q: "地図の印の山の名前はどれでしょう？", choices: ["富士山", "御嶽山", "浅間山", "白山"], answer: 0, region: "chubu", visual: { type: "terrainPin", region: "chubu", terrain: "fuji-mountain" },
        explanation: "富士山です。山梨県と静岡県の境にあり、日本一高い山です。" },
      { q: "地図の印の川の名前はどれでしょう？", choices: ["吉野川", "仁淀川", "那賀川", "四万十川"], answer: 3, region: "shikoku", visual: { type: "terrainPin", region: "shikoku", terrain: "shimanto-river" },
        explanation: "四万十川です。高知県の西部を流れ、「日本最後の清流」と呼ばれます。" },
      { q: "地図の印の火山の名前はどれでしょう？", choices: ["阿蘇山", "桜島", "雲仙岳", "霧島山"], answer: 1, region: "kyushu", visual: { type: "terrainPin", region: "kyushu", terrain: "sakurajima" },
        explanation: "桜島です。鹿児島湾に浮かぶ活火山で、今も噴煙を上げています。" }
    ]
  },
  /* ================= セット10：地形ピン当てクイズ ================= */
  {
    id: "set10", no: 10, genre: "terrain",
    title: "地形ピン当てクイズ（地図で答えよう）",
    questions: [
      { q: "地図の印の平野の名前はどれでしょう？", choices: ["石狩平野", "十勝平野", "根釧台地", "釧路湿原"], answer: 1, region: "hokkaido", visual: { type: "terrainPin", region: "hokkaido", terrain: "tokachi-plain" },
        explanation: "十勝平野です。北海道の南東部に広がり、大規模な畑作がさかんです。" },
      { q: "地図の印の川の名前はどれでしょう？", choices: ["北上川", "最上川", "阿武隈川", "鳴瀬川"], answer: 0, region: "tohoku", visual: { type: "terrainPin", region: "tohoku", terrain: "kitakami-river" },
        explanation: "北上川です。岩手県から宮城県へ流れる、東北で一番長い川です。" },
      { q: "地図の印の川の名前はどれでしょう？", choices: ["荒川", "多摩川", "利根川", "相模川"], answer: 2, region: "kanto", visual: { type: "terrainPin", region: "kanto", terrain: "tone-river" },
        explanation: "利根川です。関東平野の北を東へ流れ、銚子で太平洋に注ぎます。" },
      { q: "地図の印の平野の名前はどれでしょう？", choices: ["越後平野", "関東平野", "濃尾平野", "仙台平野"], answer: 1, region: "kanto", visual: { type: "terrainPin", region: "kanto", terrain: "kanto-plain" },
        explanation: "関東平野です。日本一広い平野で、東京都や埼玉県などの大都市があります。" },
      { q: "地図の印の川の名前はどれでしょう？", choices: ["阿賀野川", "天竜川", "木曽川", "信濃川"], answer: 3, region: "chubu", visual: { type: "terrainPin", region: "chubu", terrain: "shinano-river" },
        explanation: "信濃川です。長野県から新潟県へ流れ、日本一長い川です。" },
      { q: "地図の印の盆地の名前はどれでしょう？", choices: ["甲府盆地", "松本盆地", "諏訪盆地", "長野盆地"], answer: 0, region: "chubu", visual: { type: "terrainPin", region: "chubu", terrain: "kofu-basin" },
        explanation: "甲府盆地です。山梨県の中央にあり、ぶどうとももの産地です。" },
      { q: "地図の印の川の名前はどれでしょう？", choices: ["紀ノ川", "淀川", "大和川", "加古川"], answer: 1, region: "kinki", visual: { type: "terrainPin", region: "kinki", terrain: "yodo-river" },
        explanation: "淀川です。琵琶湖から流れ出し、大阪平野を通って大阪湾に注ぎます。" },
      { q: "地図の印の山地の名前はどれでしょう？", choices: ["四国山地", "紀伊山地", "中国山地", "讃岐山脈"], answer: 2, region: "chugoku", visual: { type: "terrainPin", region: "chugoku", terrain: "chugoku-mountains" },
        explanation: "中国山地です。中国地方の真ん中を東西にのび、山陰と山陽を分けています。" },
      { q: "地図の印の湖の名前はどれでしょう？", choices: ["中海", "琵琶湖", "児島湖", "宍道湖"], answer: 3, region: "chugoku", visual: { type: "terrainPin", region: "chugoku", terrain: "shinji-lake" },
        explanation: "宍道湖です。島根県にあり、シジミの漁で有名な汽水湖です。" },
      { q: "地図の印の川の名前はどれでしょう？", choices: ["筑後川", "球磨川", "大淀川", "川内川"], answer: 0, region: "kyushu", visual: { type: "terrainPin", region: "kyushu", terrain: "chikugo-river" },
        explanation: "筑後川です。九州最大の川で、筑紫平野を潤して有明海に注ぎます。" }
    ]
  }
];

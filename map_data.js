/* ============================================================
   にほんちず探検隊！ 地図データ (map_data.js)
   - REGIONS        : 8地方の定義（名前・色）
   - REGION_SLOTS   : 地方パズル用「全国地図」上の地方の位置
   - PREFECTURES    : 47都道府県（県庁所在地・全国地図の配置）
   - REGIONAL_POS   : 地方別地図での都道府県の配置
   - TERRAIN        : 地方ごとの地形（山脈・川・湖・平野・盆地）
   座標はすべて「中心 x, y + 幅 w, 高さ h」。学習用の模式図（タイルマップ）で、
   実際の形・縮尺とは異なります。地形の x, y は地方別地図上のピンの位置です。
   ============================================================ */

/* 地図の表示範囲（SVG viewBox） */
const MAP_VIEW = {
  national: "0 0 920 860",
  regional: {
    hokkaido: "0 0 600 460",
    tohoku:   "0 0 600 560",
    kanto:    "0 0 640 520",
    chubu:    "0 0 680 560",
    kinki:    "0 0 620 560",
    chugoku:  "0 0 680 380",
    shikoku:  "0 0 640 340",
    kyushu:   "0 0 600 640"
  }
};

/* ---------- 8地方 ---------- */
const REGIONS = [
  { id: "hokkaido", name: "北海道地方", short: "北海道", reading: "ほっかいどうちほう", color: "#4fc3f7" },
  { id: "tohoku",   name: "東北地方",   short: "東北",   reading: "とうほくちほう",   color: "#66bb6a" },
  { id: "kanto",    name: "関東地方",   short: "関東",   reading: "かんとうちほう",   color: "#ff7043" },
  { id: "chubu",    name: "中部地方",   short: "中部",   reading: "ちゅうぶちほう",   color: "#ffa726" },
  { id: "kinki",    name: "近畿地方",   short: "近畿",   reading: "きんきちほう",     color: "#ab47bc" },
  { id: "chugoku",  name: "中国地方",   short: "中国",   reading: "ちゅうごくちほう", color: "#26a69a" },
  { id: "shikoku",  name: "四国地方",   short: "四国",   reading: "しこくちほう",     color: "#ec407a" },
  { id: "kyushu",   name: "九州・沖縄地方", short: "九州・沖縄", reading: "きゅうしゅう・おきなわちほう", color: "#5c6bc0" }
];

/* 地方パズル：全国地図の上で「地方のまとまり」をはめる場所（中心＋大きさ） */
const REGION_SLOTS = {
  hokkaido: { x: 700, y: 72,  w: 190, h: 140 },
  tohoku:   { x: 670, y: 258, w: 185, h: 250 },
  kanto:    { x: 696, y: 435, w: 175, h: 140 },
  chubu:    { x: 524, y: 401, w: 245, h: 210 },
  kinki:    { x: 395, y: 467, w: 195, h: 190 },
  chugoku:  { x: 239, y: 472, w: 280, h: 110 },
  shikoku:  { x: 324, y: 576, w: 215, h: 95 },
  /* 九州・沖縄地方のピースは九州本土にはめます。沖縄県は左下に別枠で表示します */
  kyushu:   { x: 114, y: 629, w: 185, h: 210 }
};

/* ---------- 47都道府県 ----------
   id, name（漢字）, reading（ひらがな）, capital（県庁所在地）, capitalReading,
   region（地方id）, x, y, w, h（全国地図タイルマップ上の配置）, hint（有名なもの） */
const PREFECTURES = [
  /* 北海道地方 */
  { id: "hokkaido", name: "北海道", reading: "ほっかいどう", capital: "札幌市", capitalReading: "さっぽろし", region: "hokkaido", x: 700, y: 72, w: 170, h: 120, hint: "日本で一番大きな都道府県。牛乳やじゃがいもの生産がさかん。" },
  /* 東北地方 */
  { id: "aomori", name: "青森県", reading: "あおもりけん", capital: "青森市", capitalReading: "あおもりし", region: "tohoku", x: 690, y: 166, w: 84, h: 50, hint: "りんごの生産量が日本一。本州の一番北にある県。" },
  { id: "iwate", name: "岩手県", reading: "いわてけん", capital: "盛岡市", capitalReading: "もりおかし", region: "tohoku", x: 716, y: 224, w: 72, h: 66, hint: "北海道のつぎに大きな県。わんこそばが有名。" },
  { id: "miyagi", name: "宮城県", reading: "みやぎけん", capital: "仙台市", capitalReading: "せんだいし", region: "tohoku", x: 712, y: 288, w: 72, h: 56, hint: "仙台市は東北で一番大きな都市。牛タンが有名。" },
  { id: "akita", name: "秋田県", reading: "あきたけん", capital: "秋田市", capitalReading: "あきたし", region: "tohoku", x: 618, y: 224, w: 58, h: 62, hint: "お米（あきたこまち）と きりたんぽが有名。" },
  { id: "yamagata", name: "山形県", reading: "やまがたけん", capital: "山形市", capitalReading: "やまがたし", region: "tohoku", x: 638, y: 286, w: 62, h: 56, hint: "さくらんぼの生産量が日本一。" },
  { id: "fukushima", name: "福島県", reading: "ふくしまけん", capital: "福島市", capitalReading: "ふくしまし", region: "tohoku", x: 684, y: 344, w: 96, h: 52, hint: "ももの生産がさかん。会津には歴史のある町並みが残る。" },
  /* 関東地方 */
  { id: "ibaraki", name: "茨城県", reading: "いばらきけん", capital: "水戸市", capitalReading: "みとし", region: "kanto", x: 748, y: 400, w: 58, h: 56, hint: "納豆とメロンが有名。筑波山がある。" },
  { id: "tochigi", name: "栃木県", reading: "とちぎけん", capital: "宇都宮市", capitalReading: "うつのみやし", region: "kanto", x: 688, y: 398, w: 54, h: 46, hint: "いちごの生産量が日本一。日光東照宮がある。餃子も有名。" },
  { id: "gunma", name: "群馬県", reading: "ぐんまけん", capital: "前橋市", capitalReading: "まえばしし", region: "kanto", x: 626, y: 394, w: 58, h: 48, hint: "草津温泉や伊香保温泉など温泉が多い。こんにゃくが有名。" },
  { id: "saitama", name: "埼玉県", reading: "さいたまけん", capital: "さいたま市", capitalReading: "さいたまし", region: "kanto", x: 662, y: 434, w: 72, h: 36, hint: "海に面していない内陸の県。ねぎや おせんべいが有名。" },
  { id: "chiba", name: "千葉県", reading: "ちばけん", capital: "千葉市", capitalReading: "ちばし", region: "kanto", x: 748, y: 462, w: 56, h: 64, hint: "落花生（ピーナッツ）の生産量が日本一。房総半島がある。" },
  { id: "tokyo", name: "東京都", reading: "とうきょうと", capital: "新宿区", capitalReading: "しんじゅくく", region: "kanto", x: 696, y: 466, w: 48, h: 26, hint: "日本の首都。都庁は新宿区にある。人口が一番多い。" },
  { id: "kanagawa", name: "神奈川県", reading: "かながわけん", capital: "横浜市", capitalReading: "よこはまし", region: "kanto", x: 644, y: 484, w: 56, h: 30, hint: "横浜市は大きな港町。鎌倉には大仏がある。" },
  /* 中部地方 */
  { id: "niigata", name: "新潟県", reading: "にいがたけん", capital: "新潟市", capitalReading: "にいがたし", region: "chubu", x: 600, y: 332, w: 76, h: 58, hint: "お米（コシヒカリ）の生産がさかん。信濃川が流れる。佐渡島がある。" },
  { id: "toyama", name: "富山県", reading: "とやまけん", capital: "富山市", capitalReading: "とやまし", region: "chubu", x: 516, y: 356, w: 54, h: 36, hint: "立山連峰と黒部ダムが有名。薬の町としても知られる。" },
  { id: "ishikawa", name: "石川県", reading: "いしかわけん", capital: "金沢市", capitalReading: "かなざわし", region: "chubu", x: 472, y: 346, w: 38, h: 60, hint: "金沢市には兼六園がある。能登半島が北に突き出ている。" },
  { id: "fukui", name: "福井県", reading: "ふくいけん", capital: "福井市", capitalReading: "ふくいし", region: "chubu", x: 440, y: 396, w: 58, h: 34, hint: "恐竜の化石がたくさん見つかる。越前がにが有名。" },
  { id: "yamanashi", name: "山梨県", reading: "やまなしけん", capital: "甲府市", capitalReading: "こうふし", region: "chubu", x: 598, y: 442, w: 52, h: 38, hint: "ぶどうとももの生産量が日本一。富士山が県の南にある。" },
  { id: "nagano", name: "長野県", reading: "ながのけん", capital: "長野市", capitalReading: "ながのし", region: "chubu", x: 566, y: 396, w: 54, h: 54, hint: "日本アルプスに囲まれた山の県。りんごとレタスが有名。海に面していない。" },
  { id: "gifu", name: "岐阜県", reading: "ぎふけん", capital: "岐阜市", capitalReading: "ぎふし", region: "chubu", x: 498, y: 420, w: 62, h: 54, hint: "白川郷の合掌造りの家が世界遺産。海に面していない内陸の県。" },
  { id: "shizuoka", name: "静岡県", reading: "しずおかけん", capital: "静岡市", capitalReading: "しずおかし", region: "chubu", x: 580, y: 480, w: 72, h: 40, hint: "お茶の生産量が日本一。富士山と駿河湾がある。" },
  { id: "aichi", name: "愛知県", reading: "あいちけん", capital: "名古屋市", capitalReading: "なごやし", region: "chubu", x: 512, y: 466, w: 62, h: 38, hint: "自動車の生産が日本一さかん。名古屋城が有名。" },
  /* 近畿地方 */
  { id: "mie", name: "三重県", reading: "みえけん", capital: "津市", capitalReading: "つし", region: "kinki", x: 464, y: 490, w: 40, h: 58, hint: "伊勢神宮がある。真珠の養殖がさかん。" },
  { id: "shiga", name: "滋賀県", reading: "しがけん", capital: "大津市", capitalReading: "おおつし", region: "kinki", x: 442, y: 436, w: 42, h: 42, hint: "日本一大きな湖・琵琶湖がある県。" },
  { id: "kyoto", name: "京都府", reading: "きょうとふ", capital: "京都市", capitalReading: "きょうとし", region: "kinki", x: 396, y: 436, w: 48, h: 48, hint: "昔の都。金閣寺や清水寺など歴史のある建物が多い。" },
  { id: "osaka", name: "大阪府", reading: "おおさかふ", capital: "大阪市", capitalReading: "おおさかし", region: "kinki", x: 388, y: 482, w: 42, h: 42, hint: "たこ焼きと お好み焼きが有名。西日本で一番大きな都市。" },
  { id: "hyogo", name: "兵庫県", reading: "ひょうごけん", capital: "神戸市", capitalReading: "こうべし", region: "kinki", x: 344, y: 464, w: 56, h: 58, hint: "神戸港がある。姫路城は世界遺産。北は日本海、南は瀬戸内海に面する。" },
  { id: "nara", name: "奈良県", reading: "ならけん", capital: "奈良市", capitalReading: "ならし", region: "kinki", x: 428, y: 488, w: 36, h: 52, hint: "東大寺の大仏と鹿が有名。海に面していない内陸の県。" },
  { id: "wakayama", name: "和歌山県", reading: "わかやまけん", capital: "和歌山市", capitalReading: "わかやまし", region: "kinki", x: 398, y: 534, w: 58, h: 42, hint: "みかんの生産量が日本一。紀伊半島の南にある。" },
  /* 中国地方 */
  { id: "tottori", name: "鳥取県", reading: "とっとりけん", capital: "鳥取市", capitalReading: "とっとりし", region: "chugoku", x: 288, y: 440, w: 58, h: 34, hint: "鳥取砂丘が有名。人口が一番少ない県。二十世紀梨が特産。" },
  { id: "shimane", name: "島根県", reading: "しまねけん", capital: "松江市", capitalReading: "まつえし", region: "chugoku", x: 222, y: 446, w: 72, h: 36, hint: "出雲大社がある。宍道湖ではシジミがとれる。" },
  { id: "okayama", name: "岡山県", reading: "おかやまけん", capital: "岡山市", capitalReading: "おかやまし", region: "chugoku", x: 286, y: 490, w: 58, h: 44, hint: "「晴れの国」と言われるほど晴れの日が多い。白桃とマスカットが有名。" },
  { id: "hiroshima", name: "広島県", reading: "ひろしまけん", capital: "広島市", capitalReading: "ひろしまし", region: "chugoku", x: 214, y: 492, w: 66, h: 46, hint: "厳島神社と原爆ドームは世界遺産。かきの養殖がさかん。" },
  { id: "yamaguchi", name: "山口県", reading: "やまぐちけん", capital: "山口市", capitalReading: "やまぐちし", region: "chugoku", x: 138, y: 496, w: 62, h: 52, hint: "本州の一番西にある県。ふぐ（ふく）が有名。" },
  /* 四国地方 */
  { id: "tokushima", name: "徳島県", reading: "とくしまけん", capital: "徳島市", capitalReading: "とくしまし", region: "shikoku", x: 394, y: 576, w: 58, h: 40, hint: "阿波おどりが有名。すだちの生産量が日本一。鳴門の渦潮がある。" },
  { id: "kagawa", name: "香川県", reading: "かがわけん", capital: "高松市", capitalReading: "たかまつし", region: "shikoku", x: 328, y: 552, w: 58, h: 32, hint: "日本で一番面積が小さい県。さぬきうどんが有名。" },
  { id: "ehime", name: "愛媛県", reading: "えひめけん", capital: "松山市", capitalReading: "まつやまし", region: "shikoku", x: 260, y: 556, w: 70, h: 40, hint: "みかん（伊予柑）の生産がさかん。道後温泉がある。" },
  { id: "kochi", name: "高知県", reading: "こうちけん", capital: "高知市", capitalReading: "こうちし", region: "shikoku", x: 320, y: 596, w: 78, h: 42, hint: "かつお（カツオ）の水揚げが有名。四万十川が流れる。坂本龍馬の出身地。" },
  /* 九州・沖縄地方 */
  { id: "fukuoka", name: "福岡県", reading: "ふくおかけん", capital: "福岡市", capitalReading: "ふくおかし", region: "kyushu", x: 124, y: 554, w: 56, h: 44, hint: "九州で一番人口が多い県。とんこつラーメンと明太子が有名。" },
  { id: "saga", name: "佐賀県", reading: "さがけん", capital: "佐賀市", capitalReading: "さがし", region: "kyushu", x: 80, y: 580, w: 38, h: 32, hint: "有田焼や唐津焼など焼き物が有名。有明海の海苔が特産。" },
  { id: "nagasaki", name: "長崎県", reading: "ながさきけん", capital: "長崎市", capitalReading: "ながさきし", region: "kyushu", x: 50, y: 622, w: 42, h: 50, hint: "島が多く、海岸線が長い県。ちゃんぽんとカステラが有名。" },
  { id: "kumamoto", name: "熊本県", reading: "くまもとけん", capital: "熊本市", capitalReading: "くまもとし", region: "kyushu", x: 104, y: 628, w: 56, h: 56, hint: "阿蘇山がある。熊本城と すいかが有名。「火の国」と呼ばれる。" },
  { id: "oita", name: "大分県", reading: "おおいたけん", capital: "大分市", capitalReading: "おおいたし", region: "kyushu", x: 174, y: 584, w: 50, h: 50, hint: "別府温泉や湯布院温泉など温泉が多い。「おんせん県」と呼ばれる。" },
  { id: "miyazaki", name: "宮崎県", reading: "みやざきけん", capital: "宮崎市", capitalReading: "みやざきし", region: "kyushu", x: 168, y: 642, w: 52, h: 62, hint: "マンゴーの生産がさかん。日照時間が長く、プロ野球のキャンプ地になる。" },
  { id: "kagoshima", name: "鹿児島県", reading: "かごしまけん", capital: "鹿児島市", capitalReading: "かごしまし", region: "kyushu", x: 114, y: 698, w: 62, h: 56, hint: "桜島という活火山がある。さつまいもと黒豚が有名。" },
  { id: "okinawa", name: "沖縄県", reading: "おきなわけん", capital: "那覇市", capitalReading: "なはし", region: "kyushu", x: 64, y: 806, w: 76, h: 36, hint: "日本の一番南西にある県。たくさんの島からできている。首里城が有名。" }
];

/* ---------- 地方別地図での都道府県の配置 ----------
   地方ごとの地図（MAP_VIEW.regional の範囲）の中での中心 x, y と大きさ w, h */
const REGIONAL_POS = {
  /* 北海道地方（1道だけ） */
  hokkaido: { x: 300, y: 225, w: 400, h: 320 },
  /* 東北地方 */
  aomori:   { x: 300, y: 70,  w: 260, h: 110 },
  akita:    { x: 170, y: 190, w: 150, h: 130 },
  iwate:    { x: 390, y: 200, w: 170, h: 150 },
  yamagata: { x: 180, y: 340, w: 150, h: 110 },
  miyagi:   { x: 390, y: 360, w: 170, h: 110 },
  fukushima:{ x: 300, y: 480, w: 280, h: 110 },
  /* 関東地方 */
  ibaraki:  { x: 490, y: 140, w: 160, h: 170 },
  tochigi:  { x: 330, y: 110, w: 150, h: 130 },
  gunma:    { x: 160, y: 130, w: 160, h: 130 },
  saitama:  { x: 290, y: 260, w: 200, h: 90 },
  chiba:    { x: 500, y: 340, w: 140, h: 180 },
  tokyo:    { x: 330, y: 350, w: 150, h: 70 },
  kanagawa: { x: 270, y: 440, w: 170, h: 90 },
  /* 中部地方 */
  niigata:  { x: 445, y: 85,  w: 180, h: 110 },
  toyama:   { x: 300, y: 140, w: 110, h: 80 },
  ishikawa: { x: 205, y: 125, w: 70,  h: 130 },
  fukui:    { x: 180, y: 250, w: 140, h: 70 },
  nagano:   { x: 330, y: 260, w: 120, h: 160 },
  yamanashi:{ x: 445, y: 325, w: 120, h: 90 },
  gifu:     { x: 205, y: 350, w: 120, h: 110 },
  shizuoka: { x: 430, y: 445, w: 190, h: 90 },
  aichi:    { x: 250, y: 465, w: 160, h: 80 },
  /* 近畿地方 */
  shiga:    { x: 365, y: 170, w: 110, h: 120 },
  kyoto:    { x: 240, y: 160, w: 140, h: 130 },
  hyogo:    { x: 100, y: 245, w: 140, h: 190 },
  osaka:    { x: 220, y: 320, w: 100, h: 110 },
  mie:      { x: 475, y: 305, w: 110, h: 190 },
  nara:     { x: 350, y: 330, w: 90,  h: 140 },
  wakayama: { x: 270, y: 475, w: 150, h: 110 },
  /* 中国地方 */
  shimane:  { x: 300, y: 110, w: 220, h: 90 },
  tottori:  { x: 520, y: 110, w: 170, h: 90 },
  hiroshima:{ x: 280, y: 240, w: 190, h: 110 },
  okayama:  { x: 500, y: 240, w: 170, h: 110 },
  yamaguchi:{ x: 90,  y: 240, w: 160, h: 110 },
  /* 四国地方 */
  kagawa:   { x: 360, y: 90,  w: 150, h: 70 },
  tokushima:{ x: 510, y: 130, w: 150, h: 110 },
  ehime:    { x: 170, y: 120, w: 200, h: 110 },
  kochi:    { x: 330, y: 245, w: 220, h: 110 },
  /* 九州・沖縄地方 */
  fukuoka:  { x: 245, y: 90,  w: 150, h: 100 },
  saga:     { x: 120, y: 135, w: 100, h: 80 },
  oita:     { x: 400, y: 130, w: 150, h: 130 },
  nagasaki: { x: 75,  y: 240, w: 100, h: 130 },
  kumamoto: { x: 210, y: 265, w: 140, h: 150 },
  miyazaki: { x: 400, y: 305, w: 130, h: 170 },
  kagoshima:{ x: 230, y: 495, w: 170, h: 140 },
  okinawa:  { x: 115, y: 605, w: 180, h: 60 }
};

/* ---------- 地形データ ----------
   type: mountain（山脈・山）/ river（川）/ lake（湖）/ plain（平野・台地・湿原）/ basin（盆地）
   shape: point（点）/ line（線で描く）/ area（面で描く）
   path は line / area のときの座標列。x, y はピンの位置（地方別地図の座標）
   fact は小学生向けの豆知識 */
const TERRAIN = {
  hokkaido: [
    { id: "taisetsu", name: "大雪山系", reading: "たいせつさんけい", type: "mountain", shape: "line", path: [[240, 180], [300, 165], [360, 180]], x: 300, y: 175, fact: "北海道の真ん中にある山々の集まりで、「北海道の屋根」と呼ばれます。北海道で一番高い旭岳（2,291m）があります。" },
    { id: "ishikari-river", name: "石狩川", reading: "いしかりがわ", type: "river", shape: "line", path: [[210, 150], [200, 230], [215, 300]], x: 205, y: 235, fact: "北海道で一番長い川（268km）で、長さは日本で3番目です。大雪山系から石狩湾へ流れます。" },
    { id: "ishikari-plain", name: "石狩平野", reading: "いしかりへいや", type: "plain", shape: "area", path: [[150, 260], [250, 260], [250, 330], [150, 330]], x: 200, y: 295, fact: "石狩川の下流に広がる平野で、札幌市があります。お米や野菜作りがさかんです。" },
    { id: "tokachi-river", name: "十勝川", reading: "とかちがわ", type: "river", shape: "line", path: [[330, 220], [380, 280], [420, 330]], x: 385, y: 280, fact: "十勝平野を流れる川です。流域では畑作がさかんで、川の水が農業を支えています。" },
    { id: "tokachi-plain", name: "十勝平野", reading: "とかちへいや", type: "plain", shape: "area", path: [[355, 305], [450, 305], [450, 365], [355, 365]], x: 402, y: 335, fact: "日本を代表する畑作地帯です。じゃがいも・小麦・てんさい・豆類の大規模な畑が広がります。" },
    { id: "kushiro-marsh", name: "釧路湿原", reading: "くしろしつげん", type: "plain", shape: "area", path: [[445, 255], [498, 255], [498, 305], [445, 305]], x: 472, y: 280, fact: "日本最大の湿原で、タンチョウ（特別天然記念物）が暮らしています。国立公園になっています。" },
    { id: "konsen", name: "根釧台地", reading: "こんせんだいち", type: "plain", shape: "area", path: [[430, 225], [495, 225], [495, 255], [430, 255]], x: 462, y: 240, fact: "根室と釧路にまたがる台地で、広大な牧草地が広がる酪農地帯です。格子状の防風林が特徴です。" },
    { id: "mashu-lake", name: "摩周湖", reading: "ましゅうこ", type: "lake", shape: "point", x: 478, y: 205, fact: "世界でも有数の透明度をほこる湖です。流れ込む川も流れ出る川もない、カルデラ湖です。" },
    { id: "shikotsu-lake", name: "支笏湖", reading: "しこつこ", type: "lake", shape: "point", x: 168, y: 338, fact: "北海道南西部にあるカルデラ湖で、冬でも凍らない「不凍湖」として知られます。" }
  ],
  tohoku: [
    { id: "ou-mountains", name: "奥羽山脈", reading: "おううさんみゃく", type: "mountain", shape: "line", path: [[290, 140], [300, 260], [295, 400]], x: 297, y: 270, fact: "東北地方の背骨のように南北にのびる、日本最長の山脈（約500km）です。この山脈をはさんで太平洋側と日本海側で気候が大きく変わります。" },
    { id: "kitakami-river", name: "北上川", reading: "きたかみがわ", type: "river", shape: "line", path: [[420, 160], [405, 260], [415, 340]], x: 410, y: 255, fact: "東北地方で一番長い川（249km）です。岩手県から宮城県へ流れ、仙台平野の北で太平洋に出ます。" },
    { id: "mogami-river", name: "最上川", reading: "もがみがわ", type: "river", shape: "line", path: [[190, 300], [160, 350], [150, 395]], x: 168, y: 348, fact: "山形県を流れる川で、松尾芭蕉の「五月雨を集めて早し最上川」という俳句で有名です。流域全体が山形県内にある大きな川です。" },
    { id: "abukuma-river", name: "阿武隈川", reading: "あぶくまがわ", type: "river", shape: "line", path: [[300, 440], [340, 480], [380, 510]], x: 345, y: 478, fact: "福島県から宮城県へ流れる川です。東北地方では北上川についで2番目に長い川です。" },
    { id: "tsugaru-plain", name: "津軽平野", reading: "つがるへいや", type: "plain", shape: "area", path: [[185, 40], [275, 40], [275, 95], [185, 95]], x: 230, y: 68, fact: "青森県の西部にある平野で、りんご畑が広がります。岩木川が流れています。" },
    { id: "sendai-plain", name: "仙台平野", reading: "せんだいへいや", type: "plain", shape: "area", path: [[400, 330], [470, 330], [470, 405], [400, 405]], x: 435, y: 368, fact: "宮城県の太平洋側に広がる平野で、仙台市があります。「ひとめぼれ」などブランド米の産地です。" },
    { id: "shonai-plain", name: "庄内平野", reading: "しょうないへいや", type: "plain", shape: "area", path: [[110, 300], [165, 300], [165, 380], [110, 380]], x: 137, y: 340, fact: "最上川の下流、日本海側に広がる平野です。「つや姫」など おいしいお米の産地として知られます。" },
    { id: "aizu-basin", name: "会津盆地", reading: "あいづぼんち", type: "basin", shape: "area", path: [[180, 445], [265, 445], [265, 510], [180, 510]], x: 222, y: 478, fact: "福島県の西部にある盆地で、会津若松市があります。昼と夜の気温差が大きく、お米や果物作りに向いています。" },
    { id: "towada-lake", name: "十和田湖", reading: "とわだこ", type: "lake", shape: "point", x: 255, y: 128, fact: "青森県と秋田県の境にあるカルデラ湖です。ヒメマスが有名で、奥入瀬渓流へ水が流れ出ています。" },
    { id: "tazawa-lake", name: "田沢湖", reading: "たざわこ", type: "lake", shape: "point", x: 215, y: 168, fact: "秋田県にある、日本で一番深い湖（深さ423m）です。冬でも凍らないことで知られます。" }
  ],
  kanto: [
    { id: "kanto-plain", name: "関東平野", reading: "かんとうへいや", type: "plain", shape: "area", path: [[210, 225], [420, 225], [420, 395], [210, 395]], x: 315, y: 310, fact: "日本で一番広い平野です。東京都や埼玉県など大都市が集まり、約4,300万人が暮らしています。表面は関東ローム層という赤土におおわれています。" },
    { id: "tone-river", name: "利根川", reading: "とねがわ", type: "river", shape: "line", path: [[90, 205], [250, 215], [420, 205], [545, 235]], x: 300, y: 208, fact: "流域面積が日本一の川（322km）で、「坂東太郎」という愛称があります。昔は東京湾に流れていましたが、江戸時代の工事で銚子から太平洋へ流れるようになりました。" },
    { id: "kinu-river", name: "鬼怒川", reading: "きぬがわ", type: "river", shape: "line", path: [[400, 90], [425, 160], [440, 215]], x: 425, y: 150, fact: "栃木県の日光方面から流れて利根川に合流する川です。鬼怒川温泉が有名です。" },
    { id: "ara-river", name: "荒川", reading: "あらかわ", type: "river", shape: "line", path: [[215, 240], [255, 300], [285, 350]], x: 252, y: 298, fact: "埼玉県から東京都の東部を流れて東京湾に出る川です。大雨のときに町を守るため、幅の広い放水路が作られました。" },
    { id: "tama-river", name: "多摩川", reading: "たまがわ", type: "river", shape: "line", path: [[180, 385], [260, 395], [330, 415]], x: 258, y: 398, fact: "東京都と神奈川県の境を流れる川です。東京の水道水の大切な水源になっています。" },
    { id: "sagami-river", name: "相模川", reading: "さがみがわ", type: "river", shape: "line", path: [[215, 420], [235, 470], [250, 505]], x: 233, y: 465, fact: "山梨県の山中湖を源流とし、相模湾に流れ出る神奈川県の大きな川です。" },
    { id: "tsukuba-mountain", name: "筑波山", reading: "つくばさん", type: "mountain", shape: "point", x: 452, y: 168, fact: "茨城県にある標高877mの山で、「西の富士、東の筑波」と並び称されます。山の形が特徴的です。" },
    { id: "kanto-mountains", name: "関東山地", reading: "かんとうさんち", type: "mountain", shape: "line", path: [[105, 240], [130, 300], [120, 360]], x: 120, y: 300, fact: "関東平野の西側にある山地です。秩父の山々を含み、関東平野を囲むように広がっています。" }
  ],
  chubu: [
    { id: "hida-mountains", name: "飛騨山脈", reading: "ひださんみゃく", type: "mountain", shape: "line", path: [[265, 185], [300, 215], [290, 250]], x: 285, y: 218, fact: "「北アルプス」と呼ばれる山脈で、槍ヶ岳や穂高岳など3,000m級の山が集まっています。" },
    { id: "kiso-mountains", name: "木曽山脈", reading: "きそさんみゃく", type: "mountain", shape: "line", path: [[300, 300], [330, 330], [320, 360]], x: 318, y: 330, fact: "「中央アルプス」と呼ばれる山脈です。木曽駒ヶ岳（2,956m）が一番高い山です。" },
    { id: "akaishi-mountains", name: "赤石山脈", reading: "あかいしさんみゃく", type: "mountain", shape: "line", path: [[375, 330], [405, 360], [395, 395]], x: 392, y: 362, fact: "「南アルプス」と呼ばれる山脈で、北岳（3,193m）は日本で2番目に高い山です。" },
    { id: "fuji-mountain", name: "富士山", reading: "ふじさん", type: "mountain", shape: "point", x: 478, y: 382, fact: "標高3,776m、日本で一番高い山です。山梨県と静岡県の境にあり、世界遺産に登録されています。" },
    { id: "shinano-river", name: "信濃川", reading: "しなのがわ", type: "river", shape: "line", path: [[360, 240], [410, 180], [450, 130]], x: 408, y: 182, fact: "日本で一番長い川（367km）です。長野県では「千曲川」と名前が変わります。新潟平野（越後平野）を潤して日本海へ流れます。" },
    { id: "tenryu-river", name: "天竜川", reading: "てんりゅうがわ", type: "river", shape: "line", path: [[385, 345], [405, 400], [420, 450]], x: 404, y: 402, fact: "諏訪湖から遠州灘へ流れる、流れの速い川です。「暴れ天竜」とも呼ばれました。" },
    { id: "kiso-river", name: "木曽川", reading: "きそがわ", type: "river", shape: "line", path: [[240, 360], [265, 405], [285, 450]], x: 263, y: 405, fact: "長野県から愛知県へ流れ、伊勢湾に出る川です。長良川・揖斐川と合わせて「木曽三川」と呼ばれます。" },
    { id: "echigo-plain", name: "越後平野", reading: "えちごへいや", type: "plain", shape: "area", path: [[375, 40], [500, 40], [500, 95], [375, 95]], x: 437, y: 67, fact: "信濃川と阿賀野川の下流に広がる平野で、新潟県の米作りの中心地です。コシヒカリの産地として知られます。" },
    { id: "nobi-plain", name: "濃尾平野", reading: "のうびへいや", type: "plain", shape: "area", path: [[185, 430], [320, 430], [320, 490], [185, 490]], x: 252, y: 460, fact: "木曽三川の下流に広がる平野で、名古屋市があります。西部の低地では、昔、水害から家を守る「輪中」が作られました。" },
    { id: "kofu-basin", name: "甲府盆地", reading: "こうふぼんち", type: "basin", shape: "area", path: [[400, 290], [480, 290], [480, 350], [400, 350]], x: 440, y: 320, fact: "山梨県の中央にある盆地です。昼夜の気温差と日照の長さが、ぶどうやももの栽培に向いています。" },
    { id: "suwa-lake", name: "諏訪湖", reading: "すわこ", type: "lake", shape: "point", x: 352, y: 318, fact: "長野県の中央にある湖で、天竜川の源流です。冬に湖面が凍って割れる「御神渡り」が有名です。" }
  ],
  kinki: [
    { id: "biwa-lake", name: "琵琶湖", reading: "びわこ", type: "lake", shape: "area", path: [[330, 120], [395, 120], [395, 205], [330, 205]], x: 362, y: 162, fact: "滋賀県にある日本一大きな湖です。近畿地方 約1,400万人の飲み水を支える「近畿の水がめ」です。" },
    { id: "yodo-river", name: "淀川", reading: "よどがわ", type: "river", shape: "line", path: [[330, 235], [285, 275], [240, 315]], x: 285, y: 277, fact: "琵琶湖から流れ出る唯一の川（瀬田川）から続く川で、大阪湾に流れます。大阪の水道水の源です。" },
    { id: "kino-river", name: "紀ノ川", reading: "きのかわ", type: "river", shape: "line", path: [[330, 400], [280, 435], [215, 460]], x: 272, y: 432, fact: "奈良県から和歌山県を流れる川です。流域では柿やみかんなどの果物作りがさかんです。" },
    { id: "osaka-plain", name: "大阪平野", reading: "おおさかへいや", type: "plain", shape: "area", path: [[180, 285], [265, 285], [265, 365], [180, 365]], x: 222, y: 325, fact: "淀川や大和川の下流に広がる平野で、大阪市があります。昔は海だった場所が川の運ぶ土砂で陸地になりました。" },
    { id: "omi-basin", name: "近江盆地", reading: "おうみぼんち", type: "basin", shape: "area", path: [[380, 215], [418, 215], [418, 260], [380, 260]], x: 399, y: 237, fact: "琵琶湖の東側にある盆地で、「近江米」の産地です。湖の周りの平地と合わせて稲作がさかんです。" },
    { id: "kyoto-basin", name: "京都盆地", reading: "きょうとぼんち", type: "basin", shape: "area", path: [[205, 175], [285, 175], [285, 222], [205, 222]], x: 245, y: 198, fact: "三方を山に囲まれた盆地で、京都市があります。夏は蒸し暑く、冬は底冷えする盆地らしい気候です。" },
    { id: "rokko-mountain", name: "六甲山", reading: "ろっこうさん", type: "mountain", shape: "point", x: 140, y: 290, fact: "神戸市の北にある山（931m）です。山の南側の斜面に神戸の町が広がり、夜景が有名です。" },
    { id: "kii-mountains", name: "紀伊山地", reading: "きいさんち", type: "mountain", shape: "line", path: [[300, 420], [350, 450], [330, 490]], x: 328, y: 455, fact: "紀伊半島の大部分を占める山地です。雨が多く、吉野杉などの林業がさかんです。熊野古道が世界遺産になっています。" }
  ],
  chugoku: [
    { id: "chugoku-mountains", name: "中国山地", reading: "ちゅうごくさんち", type: "mountain", shape: "line", path: [[60, 180], [250, 168], [450, 172], [620, 180]], x: 330, y: 172, fact: "中国地方の真ん中を東西にのびる山地です。この山地をはさんで、日本海側の「山陰」と瀬戸内海側の「山陽」に分かれます。" },
    { id: "daisen", name: "大山", reading: "だいせん", type: "mountain", shape: "point", x: 468, y: 92, fact: "鳥取県にある標高1,729mの山で、中国地方で一番高い山です。「伯耆富士」とも呼ばれます。" },
    { id: "tottori-dunes", name: "鳥取砂丘", reading: "とっとりさきゅう", type: "plain", shape: "point", x: 565, y: 88, fact: "日本を代表する大きな砂丘です。千代川が運んだ砂が、日本海からの強い風で積み上げられてできました。" },
    { id: "shinji-lake", name: "宍道湖", reading: "しんじこ", type: "lake", shape: "point", x: 322, y: 102, fact: "島根県にある湖で、シジミの漁が有名です。海水と淡水が混ざる「汽水湖」です。" },
    { id: "sendai-river-chugoku", name: "千代川", reading: "せんだいがわ", type: "river", shape: "line", path: [[520, 120], [540, 160], [545, 200]], x: 538, y: 160, fact: "鳥取県東部を流れて日本海に出る川です。運んだ砂が鳥取砂丘のもとになりました。（宮城県の仙台とは関係ありません）" },
    { id: "asahi-river", name: "旭川", reading: "あさひがわ", type: "river", shape: "line", path: [[490, 200], [505, 245], [500, 285]], x: 500, y: 243, fact: "岡山県を流れて瀬戸内海に出る川です。岡山市の中心を流れています。（北海道の旭川市とは別の場所です）" },
    { id: "ota-river", name: "太田川", reading: "おおたがわ", type: "river", shape: "line", path: [[270, 200], [285, 245], [280, 285]], x: 280, y: 242, fact: "広島県を流れて広島湾に出る川です。広島市のデルタ（三角州）の町は、この川が運んだ土砂の上にできました。" },
    { id: "okayama-plain", name: "岡山平野", reading: "おかやまへいや", type: "plain", shape: "area", path: [[440, 255], [575, 255], [575, 295], [440, 295]], x: 507, y: 275, fact: "旭川や吉井川の下流に広がる平野です。瀬戸内海の干潟を干拓して広げられ、白桃やマスカットの産地になっています。" }
  ],
  shikoku: [
    { id: "shikoku-mountains", name: "四国山地", reading: "しこくさんち", type: "mountain", shape: "line", path: [[110, 185], [280, 172], [470, 182]], x: 290, y: 178, fact: "四国の真ん中を東西にのびる山地です。この山地をはさんで、北側の瀬戸内側と南側の太平洋側で雨の量が大きく違います。" },
    { id: "ishizuchi-mountain", name: "石鎚山", reading: "いしづちさん", type: "mountain", shape: "point", x: 185, y: 128, fact: "愛媛県にある標高1,982mの山で、西日本で一番高い山です。古くから信仰の山として知られます。" },
    { id: "tsurugi-mountain", name: "剣山", reading: "つるぎさん", type: "mountain", shape: "point", x: 445, y: 165, fact: "徳島県にある標高1,955mの山で、四国では石鎚山についで2番目に高い山です。" },
    { id: "yoshino-river", name: "吉野川", reading: "よしのがわ", type: "river", shape: "line", path: [[560, 105], [480, 125], [420, 150]], x: 488, y: 122, fact: "四国で一番大きな川（194km）です。高知県から徳島県へ流れ、「四国三郎」という愛称があります。（奈良県の吉野とは別の場所です）" },
    { id: "shimanto-river", name: "四万十川", reading: "しまんとがわ", type: "river", shape: "line", path: [[180, 230], [230, 255], [215, 290]], x: 208, y: 258, fact: "高知県を流れる川で、「日本最後の清流」と呼ばれます。橋げたのない「沈下橋」が有名です。" },
    { id: "sanuki-plain", name: "讃岐平野", reading: "さぬきへいや", type: "plain", shape: "area", path: [[300, 62], [425, 62], [425, 100], [300, 100]], x: 362, y: 81, fact: "香川県にある平野です。雨が少ないため、水をためる「ため池」が日本で一番多く作られました。満濃池が有名です。" },
    { id: "tokushima-plain", name: "徳島平野", reading: "とくしまへいや", type: "plain", shape: "area", path: [[455, 88], [575, 88], [575, 128], [455, 128]], x: 515, y: 108, fact: "吉野川の下流に広がる平野です。れんこんやすだちの栽培がさかんです。" }
  ],
  kyushu: [
    { id: "chikushi-mountains", name: "筑紫山地", reading: "ちくしさんち", type: "mountain", shape: "line", path: [[190, 150], [260, 140], [320, 155]], x: 255, y: 146, fact: "九州の北部、福岡県から佐賀県・大分県にかけて広がる山地です。" },
    { id: "kyushu-mountains", name: "九州山地", reading: "きゅうしゅうさんち", type: "mountain", shape: "line", path: [[300, 240], [340, 300], [320, 360]], x: 325, y: 300, fact: "九州の真ん中を南北にのびる山地で、「九州の屋根」と呼ばれます。深い谷が多い山地です。" },
    { id: "aso-mountain", name: "阿蘇山", reading: "あそさん", type: "mountain", shape: "point", x: 272, y: 252, fact: "熊本県にある活火山で、世界有数の大きなカルデラ（くぼ地）があります。カルデラの中に町や田畑があります。" },
    { id: "sakurajima", name: "桜島", reading: "さくらじま", type: "mountain", shape: "point", x: 238, y: 462, fact: "鹿児島湾に浮かぶ活火山の島です。今も噴火を繰り返し、火山灰が降ります。大根（桜島大根）が特産です。" },
    { id: "chikugo-river", name: "筑後川", reading: "ちくごがわ", type: "river", shape: "line", path: [[330, 160], [280, 175], [230, 195]], x: 278, y: 176, fact: "九州で一番大きな川（143km）で、「筑紫次郎」という愛称があります。有明海に流れます。" },
    { id: "kuma-river", name: "球磨川", reading: "くまがわ", type: "river", shape: "line", path: [[155, 305], [195, 330], [235, 318]], x: 196, y: 320, fact: "熊本県を流れる、日本三大急流の一つです。流れが速く、川下りが有名です。" },
    { id: "chikushi-plain", name: "筑紫平野", reading: "ちくしへいや", type: "plain", shape: "area", path: [[185, 165], [300, 165], [300, 205], [185, 205]], x: 242, y: 185, fact: "筑後川の下流に広がる、九州で一番広い平野です。有明海の干拓地もあり、お米作りがさかんです。" },
    { id: "kumamoto-plain", name: "熊本平野", reading: "くまもとへいや", type: "plain", shape: "area", path: [[150, 285], [215, 285], [215, 335], [150, 335]], x: 182, y: 310, fact: "白川や緑川の下流に広がる平野です。地下水が豊富で、熊本市の水道はほぼ地下水でまかなわれています。" },
    { id: "miyazaki-plain", name: "宮崎平野", reading: "みやざきへいや", type: "plain", shape: "area", path: [[395, 300], [460, 300], [460, 375], [395, 375]], x: 427, y: 337, fact: "大淀川などの下流に広がる平野です。温暖な気候を生かし、野菜の促成栽培がさかんです。" },
    { id: "shirasu-plateau", name: "シラス台地", reading: "しらすだいち", type: "plain", shape: "area", path: [[170, 470], [300, 470], [300, 545], [170, 545]], x: 235, y: 507, fact: "火山灰が積もってできた台地です。水もちが悪いため、昔は畑作が工夫されました。さつまいもの栽培がさかんです。" }
  ]
};

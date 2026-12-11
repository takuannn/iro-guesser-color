(function () {
  "use strict";

  function hexToRgb(hex) {
    const clean = String(hex || "").trim().replace(/^#/, "");
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }

  function c(id, name, kana, hex) {
    const upperHex = `#${String(hex).replace(/^#/, "").toUpperCase()}`;
    return {
      id,
      name,
      kana,
      hex: upperHex,
      rgb: hexToRgb(upperHex),
    };
  }

  // JIS Z 8102:2001 物体色の色名（慣用色名・和色147色）
  const COLORS = [
    // 赤系（R・RP）
    c("toki", "鴇色", "ときいろ", "#F9A1D0"),
    c("tsutsuji", "躑躅色", "つつじいろ", "#CB4B94"),
    c("sakura", "桜色", "さくらいろ", "#F7C8D0"),
    c("bara", "薔薇色", "ばらいろ", "#D34778"),
    c("karakurenai", "韓紅花", "からくれない", "#E3557F"),
    c("sango", "珊瑚色", "さんごいろ", "#FF87A0"),
    c("koubai", "紅梅色", "こうばいいろ", "#E08899"),
    c("momo", "桃色", "ももいろ", "#E38698"),
    c("beni", "紅色", "べにいろ", "#BD1E48"),
    c("beniaka", "紅赤", "べにあか", "#B92946"),
    c("enji", "臙脂", "えんじ", "#AE3846"),
    c("suou", "蘇芳", "すおう", "#974B52"),
    c("akane", "茜色", "あかねいろ", "#A0283A"),
    c("aka", "赤", "あか", "#BF1E33"),
    c("shu", "朱色", "しゅいろ", "#ED514E"),
    c("benikaba", "紅樺色", "べにかばいろ", "#A14641"),
    c("benihi", "紅緋", "べにひ", "#EE5145"),
    c("entan", "鉛丹色", "えんたんいろ", "#D3503C"),
    c("beniebicha", "紅海老茶", "べにえびちゃ", "#703B32"),
    c("tobi", "鳶色", "とびいろ", "#7D483E"),
    c("azuki", "小豆色", "あずきいろ", "#946259"),
    c("bengara", "弁柄色", "べんがらいろ", "#8A4031"),
    c("ebicha", "海老茶", "えびちゃ", "#6D3D33"),
    c("kinaka", "金赤", "きんあか", "#ED542A"),
    c("akacha", "赤茶", "あかちゃ", "#B15237"),
    c("akasabi", "赤錆色", "あかさびいろ", "#923A21"),

    // 黄赤系（R・YR）
    c("ouni", "黄丹", "おうに", "#EF6D3E"),
    c("akadaidai", "赤橙", "あかだいだい", "#ED551B"),
    c("kaki", "柿色", "かきいろ", "#E06030"),
    c("nikkei", "肉桂色", "にっけいいろ", "#B97761"),
    c("kaba", "樺色", "かばいろ", "#BD4A1D"),
    c("renga", "煉瓦色", "れんがいろ", "#974E33"),
    c("sabi", "錆色", "さびいろ", "#664134"),
    c("hiwada", "檜皮色", "ひわだいろ", "#8A604F"),
    c("kuri", "栗色", "くりいろ", "#754C38"),
    c("kiaka", "黄赤", "きあか", "#E45E00"),
    c("taisha", "代赭", "たいしゃ", "#BA6432"),
    c("rakuda", "駱駝色", "らくだいろ", "#B67A52"),
    c("kicha", "黄茶", "きちゃ", "#BB6421"),
    c("hada", "肌色", "はだいろ", "#F4BE9B"),
    c("daidai", "橙色", "だいだいいろ", "#FD7E00"),
    c("haicha", "灰茶", "はいちゃ", "#866955"),
    c("cha", "茶色", "ちゃいろ", "#734E30"),
    c("kogecha", "焦茶", "こげちゃ", "#594639"),
    c("kouji", "柑子色", "こうじいろ", "#FFA75E"),
    c("anzu", "杏色", "あんずいろ", "#DDA273"),
    c("mikan", "蜜柑色", "みかんいろ", "#FA8000"),
    c("kasshoku", "褐色", "かっしょく", "#763900"),
    c("tsuchi", "土色", "つちいろ", "#A96E2D"),
    c("komugi", "小麦色", "こむぎいろ", "#D9A46D"),
    c("kohaku", "琥珀色", "こはくいろ", "#C67400"),
    c("kincha", "金茶", "きんちゃ", "#C47600"),

    // 黄系（YR・Y）
    c("tamago", "卵色", "たまごいろ", "#FABE6F"),
    c("yamabuki", "山吹色", "やまぶきいろ", "#FFA500"),
    c("oudo", "黄土色", "おうどいろ", "#C18A39"),
    c("kuchiba", "朽葉色", "くちばいろ", "#897868"),
    c("himawari", "向日葵色", "ひまわりいろ", "#FFB500"),
    c("ukon", "鬱金色", "うこんいろ", "#FCAC00"),
    c("suna", "砂色", "すないろ", "#C9B9A8"),
    c("karashi", "芥子色", "からしいろ", "#CDA966"),
    c("kiiro", "黄色", "きいろ", "#FFBE00"),
    c("tanpopo", "蒲公英色", "たんぽぽいろ", "#FFBE00"),
    c("uguisucha", "鶯茶", "うぐいすちゃ", "#70613A"),
    c("chuuki", "中黄", "ちゅうき", "#FAD43A"),
    c("kariyasu", "刈安色", "かりやすいろ", "#EED67E"),
    c("kihada", "黄蘗色", "きはだいろ", "#D9CB65"),
    c("miru", "海松色", "みるいろ", "#736F55"),

    // 黄緑・緑系（GY・G）
    c("hiwa", "鶸色", "ひわいろ", "#C2C05C"),
    c("uguisu", "鶯色", "うぐいすいろ", "#71714A"),
    c("matcha", "抹茶色", "まっちゃいろ", "#BDBF92"),
    c("kimidori", "黄緑", "きみどり", "#B9C42F"),
    c("koke", "苔色", "こけいろ", "#7A7F46"),
    c("wakakusa", "若草色", "わかくさいろ", "#A9B735"),
    c("moegi", "萌黄", "もえぎ", "#96AA3D"),
    c("kusa", "草色", "くさいろ", "#72814B"),
    c("wakaba", "若葉色", "わかばいろ", "#AFC297"),
    c("matsuba", "松葉色", "まつばいろ", "#6E815C"),
    c("byakuroku", "白緑", "びゃくろく", "#CADBCF"),
    c("midori", "緑", "みどり", "#4DB56A"),
    c("tokiwa", "常磐色", "ときわいろ", "#357C4C"),
    c("rokusho", "緑青色", "ろくしょういろ", "#5F836D"),
    c("chitosemidori", "千歳緑", "ちとせみどり", "#4A6956"),
    c("fukamidori", "深緑", "ふかみどり", "#005731"),
    c("moegi_iro", "萌葱色", "もえぎいろ", "#15543B"),
    c("wakatake", "若竹色", "わかたけいろ", "#49A581"),
    c("seiji", "青磁色", "せいじいろ", "#80AA9F"),

    // 青緑・青系（BG・B）
    c("aotake", "青竹色", "あおたけいろ", "#7AAAAC"),
    c("tetsu", "鉄色", "てついろ", "#244344"),
    c("aomidori", "青緑", "あおみどり", "#0090A8"),
    c("sabiasagi", "錆浅葱", "さびあさぎ", "#6C8D9B"),
    c("mizuasagi", "水浅葱", "みずあさぎ", "#7A99AA"),
    c("shinbashi", "新橋色", "しんばしいろ", "#69AAC6"),
    c("asagi", "浅葱色", "あさぎいろ", "#0087AA"),
    c("byakugun", "白群", "びゃくぐん", "#84B5CF"),
    c("nando", "納戸色", "なんどいろ", "#166A88"),
    c("kamenozoki", "甕覗き", "かめのぞき", "#8CB4CE"),
    c("mizu", "水色", "みずいろ", "#A9CEEC"),
    c("ainezu", "藍鼠", "あいねず", "#5E7184"),
    c("sora", "空色", "そらいろ", "#95C0EC"),
    c("ao", "青", "あお", "#0067C0"),

    // 青紫・紫・赤紫系（PB・P・RP）
    c("ai", "藍色", "あいいろ", "#2E4B71"),
    c("koiai", "濃藍", "こいあい", "#20324E"),
    c("wasurenagusa", "勿忘草色", "わすれなぐさいろ", "#92AFE4"),
    c("tsuyukusa", "露草色", "つゆくさいろ", "#3D7CCE"),
    c("hanada", "縹色", "はなだいろ", "#3C639B"),
    c("konjo", "紺青", "こんじょう", "#3D496B"),
    c("ruri", "瑠璃色", "るりいろ", "#3451A4"),
    c("rurikon", "瑠璃紺", "るりこん", "#324784"),
    c("kon", "紺色", "こんいろ", "#333C5E"),
    c("kakitsubata", "杜若色", "かきつばたいろ", "#4C5DAB"),
    c("kachi", "勝色", "かちいろ", "#383C57"),
    c("gunjo", "群青色", "ぐんじょういろ", "#414FA3"),
    c("tetsukon", "鉄紺", "てつこん", "#232538"),
    c("fujinando", "藤納戸", "ふじなんど", "#6869A8"),
    c("kikyo", "桔梗色", "ききょういろ", "#4A49AD"),
    c("konai", "紺藍", "こんあい", "#35357D"),
    c("fuji", "藤色", "ふじいろ", "#A09BD8"),
    c("fujimurasaki", "藤紫", "ふじむらさき", "#948BDB"),
    c("aomurasaki", "青紫", "あおむらさき", "#704CBC"),
    c("sumire", "菫色", "すみれいろ", "#6D52AB"),
    c("hatoba", "鳩羽色", "はとばいろ", "#675D7E"),
    c("shobu", "菖蒲色", "しょうぶいろ", "#7051AA"),
    c("edomurasaki", "江戸紫", "えどむらさき", "#5F4C86"),
    c("murasaki", "紫", "むらさき", "#A260BF"),
    c("kodaimurasaki", "古代紫", "こだいむらさき", "#775686"),
    c("nasukon", "茄子紺", "なすこん", "#47384F"),
    c("shikon", "紫紺", "しこん", "#402949"),
    c("ayame", "あやめ色", "あやめいろ", "#C27BC8"),
    c("botan", "牡丹色", "ぼたんいろ", "#C24DAE"),
    c("akamurasaki", "赤紫", "あかむらさき", "#C54EA0"),

    // 無彩色・低彩度・金属色系（N）
    c("shiro", "白", "しろ", "#F1F1F1"),
    c("gofun", "胡粉色", "ごふんいろ", "#F2E8EC"),
    c("kinari", "生成り色", "きなりいろ", "#F0E2E0"),
    c("zouge", "象牙色", "ぞうげいろ", "#E3D4CA"),
    c("ginnezu", "銀鼠", "ぎんねず", "#A0A0A0"),
    c("chanezu", "茶鼠", "ちゃねず", "#9F9190"),
    c("nezumi", "鼠色", "ねずみいろ", "#868686"),
    c("rikyunezu", "利休鼠", "りきゅうねず", "#787C7A"),
    c("namari", "鉛色", "なまりいろ", "#797A88"),
    c("hai", "灰色", "はいいろ", "#797979"),
    c("susutake", "煤竹色", "すすたけいろ", "#605448"),
    c("kurocha", "黒茶", "くろちゃ", "#3E2E28"),
    c("sumi", "墨", "すみ", "#313131"),
    c("kuro", "黒", "くろ", "#262626"),
    c("tetsuguro", "鉄黒", "てつぐろ", "#262626"),
    c("kin", "金色", "きんいろ", "#C8861F"),
    c("gin", "銀色", "ぎんいろ", "#A0A0A0"),
  ];

  // ありきたりな基本色・漆黒・金属色の除外（JISの「黄色」は「黄」に該当するため併せて除外）
  const EXCLUDED_BASIC_NAMES = new Set([
    "白",
    "黒",
    "灰色",
    "鼠色",
    "漆黒",
    "赤",
    "青",
    "黄",
    "黄色",
    "緑",
    "紫",
    "茶色",
    "橙色",
    "桃色",
    "水色",
    "空色",
    "紺色",
    "黄緑",
    "青緑",
    "赤紫",
    "青紫",
    "黄土色",
    "薄橙",
  ]);

  function srgbToLinear(u) {
    const x = u / 255;
    return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  }

  function rgbToOklab(r, g, b) {
    const lr = srgbToLinear(r);
    const lg = srgbToLinear(g);
    const lb = srgbToLinear(b);

    const l = Math.cbrt(
      0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb
    );
    const m = Math.cbrt(
      0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb
    );
    const s = Math.cbrt(
      0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb
    );

    const L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
    const a = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
    const bb = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
    const C = Math.hypot(a, bb);
    return { L, a, b: bb, C };
  }

  function oklabDeltaE(rgb1, rgb2) {
    const o1 = rgbToOklab(rgb1.r, rgb1.g, rgb1.b);
    const o2 = rgbToOklab(rgb2.r, rgb2.g, rgb2.b);
    return Math.hypot(o1.L - o2.L, o1.a - o2.a, o1.b - o2.b);
  }

  function shuffleFisherYates(list, rng = Math.random) {
    const arr = Array.isArray(list) ? list.slice() : [];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function isValidPoolColor(item) {
    if (!item || EXCLUDED_BASIC_NAMES.has(item.name)) return false;
    const { L, C } = rgbToOklab(item.rgb.r, item.rgb.g, item.rgb.b);
    return C >= 0.050 && L >= 0.15 && L <= 0.94;
  }

  function getValidColorPool(sourceColors = COLORS) {
    return (Array.isArray(sourceColors) ? sourceColors : COLORS).filter(
      isValidPoolColor
    );
  }

  function isDistinctFromPicked(candidate, pickedList, minDelta = 0.035) {
    for (const p of pickedList) {
      if (p.id === candidate.id) return false;
      if (oklabDeltaE(p.rgb, candidate.rgb) < minDelta) return false;
    }
    return true;
  }

  // 16色カルタパレット生成：正解1色 ＋ 近傍4色（0.04 <= ΔE <= 0.16）＋ その他11色
  function generateKarutaPalette(
    targetColor,
    pool = getValidColorPool(),
    rng = Math.random
  ) {
    const picked = [targetColor];
    const pickedIds = new Set([targetColor.id]);
    const candidates = pool
      .filter((item) => item && item.id !== targetColor.id)
      .map((item) => ({
        item,
        deltaE: oklabDeltaE(targetColor.rgb, item.rgb),
      }));

    // 1. 紛らわしい近傍枠（0.04 <= ΔE <= 0.16）からランダムに最大4色
    const nearbyInBand = shuffleFisherYates(
      candidates.filter((cnd) => cnd.deltaE >= 0.04 && cnd.deltaE <= 0.16),
      rng
    );
    let nearbyCount = 0;
    for (const cnd of nearbyInBand) {
      if (nearbyCount >= 4) break;
      if (isDistinctFromPicked(cnd.item, picked, 0.035)) {
        picked.push(cnd.item);
        pickedIds.add(cnd.item.id);
        nearbyCount += 1;
      }
    }

    // 4色未満の場合は ΔE >= 0.035 を満たす中で近い順に補完
    if (nearbyCount < 4) {
      const sortedClose = candidates
        .filter((cnd) => !pickedIds.has(cnd.item.id) && cnd.deltaE >= 0.035)
        .sort((a, b) => a.deltaE - b.deltaE);
      for (const cnd of sortedClose) {
        if (nearbyCount >= 4) break;
        if (isDistinctFromPicked(cnd.item, picked, 0.035)) {
          picked.push(cnd.item);
          pickedIds.add(cnd.item.id);
          nearbyCount += 1;
        }
      }
    }

    // 2. 残りのプールから重複・酷似（ΔE < 0.035）を避けて合計16色までランダム抽出
    const remaining = shuffleFisherYates(
      candidates.filter((cnd) => !pickedIds.has(cnd.item.id)).map((cnd) => cnd.item),
      rng
    );
    for (const item of remaining) {
      if (picked.length >= 16) break;
      if (isDistinctFromPicked(item, picked, 0.035)) {
        picked.push(item);
        pickedIds.add(item.id);
      }
    }

    // 万一 ΔE >= 0.035 制約で16色に満たない場合のみ重複除外のみで補完
    if (picked.length < 16) {
      for (const item of remaining) {
        if (picked.length >= 16) break;
        if (!pickedIds.has(item.id)) {
          picked.push(item);
          pickedIds.add(item.id);
        }
      }
    }

    return shuffleFisherYates(picked.slice(0, 16), rng);
  }

  window.IroGuesserColors = {
    COLORS,
    EXCLUDED_BASIC_NAMES,
    rgbToOklab,
    oklabDeltaE,
    shuffleFisherYates,
    isValidPoolColor,
    getValidColorPool,
    generateKarutaPalette,
  };
})();

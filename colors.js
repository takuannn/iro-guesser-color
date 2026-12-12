(function () {
  "use strict";

  // JIS Z 8102 慣用色名（和色147色）：除外28・初級24・中級52・上級43
  const COLORS = [
  {
    "id": "momo",
    "name": "桃色",
    "kana": "ももいろ",
    "ruby": [
      [
        "桃色",
        "ももいろ"
      ]
    ],
    "hex": "#E38698",
    "rgb": {
      "r": 227,
      "g": 134,
      "b": 152
    },
    "lab": [
      66.253,
      37.6629,
      5.9098
    ],
    "difficulty": "exclude"
  },
  {
    "id": "hada",
    "name": "肌色",
    "kana": "はだいろ",
    "ruby": [
      [
        "肌色",
        "はだいろ"
      ]
    ],
    "hex": "#F4BE9B",
    "rgb": {
      "r": 244,
      "g": 190,
      "b": 155
    },
    "lab": [
      80.9772,
      14.7854,
      25.1233
    ],
    "difficulty": "exclude"
  },
  {
    "id": "kiiro",
    "name": "黄色",
    "kana": "きいろ",
    "ruby": [
      [
        "黄色",
        "きいろ"
      ]
    ],
    "hex": "#FFBE00",
    "rgb": {
      "r": 255,
      "g": 190,
      "b": 0
    },
    "lab": [
      80.7898,
      10.9039,
      82.8655
    ],
    "difficulty": "exclude"
  },
  {
    "id": "midori",
    "name": "緑",
    "kana": "みどり",
    "ruby": [
      [
        "緑",
        "みどり"
      ]
    ],
    "hex": "#4DB56A",
    "rgb": {
      "r": 77,
      "g": 181,
      "b": 106
    },
    "lab": [
      66.2625,
      -46.7293,
      29.3922
    ],
    "difficulty": "exclude"
  },
  {
    "id": "ao",
    "name": "青",
    "kana": "あお",
    "ruby": [
      [
        "青",
        "あお"
      ]
    ],
    "hex": "#0067C0",
    "rgb": {
      "r": 0,
      "g": 103,
      "b": 192
    },
    "lab": [
      43.5135,
      9.7855,
      -53.4287
    ],
    "difficulty": "exclude"
  },
  {
    "id": "mizu",
    "name": "水色",
    "kana": "みずいろ",
    "ruby": [
      [
        "水色",
        "みずいろ"
      ]
    ],
    "hex": "#A9CEEC",
    "rgb": {
      "r": 169,
      "g": 206,
      "b": 236
    },
    "lab": [
      81.0887,
      -5.4737,
      -18.7856
    ],
    "difficulty": "exclude"
  },
  {
    "id": "murasaki",
    "name": "紫",
    "kana": "むらさき",
    "ruby": [
      [
        "紫",
        "むらさき"
      ]
    ],
    "hex": "#A260BF",
    "rgb": {
      "r": 162,
      "g": 96,
      "b": 191
    },
    "lab": [
      51.6211,
      43.1347,
      -39.3439
    ],
    "difficulty": "exclude"
  },
  {
    "id": "shiro",
    "name": "白",
    "kana": "しろ",
    "ruby": [
      [
        "白",
        "しろ"
      ]
    ],
    "hex": "#F1F1F1",
    "rgb": {
      "r": 241,
      "g": 241,
      "b": 241
    },
    "lab": [
      95.145,
      -0.0,
      0.0
    ],
    "difficulty": "exclude"
  },
  {
    "id": "hai",
    "name": "灰色",
    "kana": "はいいろ",
    "ruby": [
      [
        "灰色",
        "はいいろ"
      ]
    ],
    "hex": "#797979",
    "rgb": {
      "r": 121,
      "g": 121,
      "b": 121
    },
    "lab": [
      50.8275,
      -0.0,
      0.0
    ],
    "difficulty": "exclude"
  },
  {
    "id": "kuro",
    "name": "黒",
    "kana": "くろ",
    "ruby": [
      [
        "黒",
        "くろ"
      ]
    ],
    "hex": "#262626",
    "rgb": {
      "r": 38,
      "g": 38,
      "b": 38
    },
    "lab": [
      15.1597,
      -0.0,
      0.0
    ],
    "difficulty": "exclude"
  },
  {
    "id": "beni",
    "name": "紅色",
    "kana": "くれないいろ",
    "ruby": [
      [
        "紅色",
        "くれないいろ"
      ]
    ],
    "hex": "#BD1E48",
    "rgb": {
      "r": 189,
      "g": 30,
      "b": 72
    },
    "lab": [
      41.5617,
      61.7539,
      18.0069
    ],
    "difficulty": "exclude"
  },
  {
    "id": "sakura",
    "name": "桜色",
    "kana": "さくらいろ",
    "ruby": [
      [
        "桜色",
        "さくらいろ"
      ]
    ],
    "hex": "#FCE2E9",
    "rgb": {
      "r": 252,
      "g": 226,
      "b": 233
    },
    "lab": [
      92.1196,
      10.0469,
      -0.1525
    ],
    "difficulty": "exclude"
  },
  {
    "id": "mikan",
    "name": "蜜柑色",
    "kana": "みかんいろ",
    "ruby": [
      [
        "蜜柑色",
        "みかんいろ"
      ]
    ],
    "hex": "#FA8000",
    "rgb": {
      "r": 250,
      "g": 128,
      "b": 0
    },
    "lab": [
      66.3425,
      40.8789,
      73.2279
    ],
    "difficulty": "exclude"
  },
  {
    "id": "shu",
    "name": "朱色",
    "kana": "しゅいろ",
    "ruby": [
      [
        "朱色",
        "しゅいろ"
      ]
    ],
    "hex": "#ED514E",
    "rgb": {
      "r": 237,
      "g": 81,
      "b": 78
    },
    "lab": [
      56.5306,
      59.6953,
      35.2466
    ],
    "difficulty": "exclude"
  },
  {
    "id": "kuri",
    "name": "栗色",
    "kana": "くりいろ",
    "ruby": [
      [
        "栗色",
        "くりいろ"
      ]
    ],
    "hex": "#754C38",
    "rgb": {
      "r": 117,
      "g": 76,
      "b": 56
    },
    "lab": [
      36.437,
      14.915,
      18.9637
    ],
    "difficulty": "exclude"
  },
  {
    "id": "kogecha",
    "name": "焦茶",
    "kana": "こげちゃ",
    "ruby": [
      [
        "焦茶",
        "こげちゃ"
      ]
    ],
    "hex": "#594639",
    "rgb": {
      "r": 89,
      "g": 70,
      "b": 57
    },
    "lab": [
      31.347,
      5.986,
      10.9253
    ],
    "difficulty": "exclude"
  },
  {
    "id": "kitsune",
    "name": "狐色",
    "kana": "きつねいろ",
    "ruby": [
      [
        "狐色",
        "きつねいろ"
      ]
    ],
    "hex": "#D99A4E",
    "rgb": {
      "r": 217,
      "g": 154,
      "b": 78
    },
    "lab": [
      68.3263,
      15.9935,
      48.361
    ],
    "difficulty": "exclude"
  },
  {
    "id": "oudo",
    "name": "黄土色",
    "kana": "おうどいろ",
    "ruby": [
      [
        "黄土色",
        "おうどいろ"
      ]
    ],
    "hex": "#C18A39",
    "rgb": {
      "r": 193,
      "g": 138,
      "b": 57
    },
    "lab": [
      61.492,
      13.1701,
      50.02
    ],
    "difficulty": "exclude"
  },
  {
    "id": "tsuchi",
    "name": "土色",
    "kana": "つちいろ",
    "ruby": [
      [
        "土色",
        "つちいろ"
      ]
    ],
    "hex": "#A96E2D",
    "rgb": {
      "r": 169,
      "g": 110,
      "b": 45
    },
    "lab": [
      51.5858,
      17.5885,
      44.3421
    ],
    "difficulty": "exclude"
  },
  {
    "id": "yamabuki",
    "name": "山吹色",
    "kana": "やまぶきいろ",
    "ruby": [
      [
        "山吹色",
        "やまぶきいろ"
      ]
    ],
    "hex": "#FFA500",
    "rgb": {
      "r": 255,
      "g": 165,
      "b": 0
    },
    "lab": [
      74.9357,
      23.9332,
      78.9498
    ],
    "difficulty": "exclude"
  },
  {
    "id": "tamago",
    "name": "卵色",
    "kana": "たまごいろ",
    "ruby": [
      [
        "卵色",
        "たまごいろ"
      ]
    ],
    "hex": "#FABE6F",
    "rgb": {
      "r": 250,
      "g": 190,
      "b": 111
    },
    "lab": [
      80.9068,
      12.902,
      47.8112
    ],
    "difficulty": "exclude"
  },
  {
    "id": "wakakusa",
    "name": "若草色",
    "kana": "わかくさいろ",
    "ruby": [
      [
        "若草色",
        "わかくさいろ"
      ]
    ],
    "hex": "#A9B735",
    "rgb": {
      "r": 169,
      "g": 183,
      "b": 53
    },
    "lab": [
      71.255,
      -21.3749,
      60.827
    ],
    "difficulty": "exclude"
  },
  {
    "id": "wakaba",
    "name": "若葉色",
    "kana": "わかばいろ",
    "ruby": [
      [
        "若葉色",
        "わかばいろ"
      ]
    ],
    "hex": "#AFC297",
    "rgb": {
      "r": 175,
      "g": 194,
      "b": 151
    },
    "lab": [
      76.0273,
      -14.158,
      19.5213
    ],
    "difficulty": "exclude"
  },
  {
    "id": "matcha",
    "name": "抹茶色",
    "kana": "まっちゃいろ",
    "ruby": [
      [
        "抹茶色",
        "まっちゃいろ"
      ]
    ],
    "hex": "#BDBF92",
    "rgb": {
      "r": 189,
      "g": 191,
      "b": 146
    },
    "lab": [
      76.1651,
      -8.1285,
      22.5447
    ],
    "difficulty": "exclude"
  },
  {
    "id": "fukamidori",
    "name": "深緑",
    "kana": "ふかみどり",
    "ruby": [
      [
        "深緑",
        "ふかみどり"
      ]
    ],
    "hex": "#005731",
    "rgb": {
      "r": 0,
      "g": 87,
      "b": 49
    },
    "lab": [
      31.8924,
      -33.0652,
      15.7854
    ],
    "difficulty": "exclude"
  },
  {
    "id": "sora",
    "name": "空色",
    "kana": "そらいろ",
    "ruby": [
      [
        "空色",
        "そらいろ"
      ]
    ],
    "hex": "#95C0EC",
    "rgb": {
      "r": 149,
      "g": 192,
      "b": 236
    },
    "lab": [
      76.1567,
      -3.5868,
      -26.3946
    ],
    "difficulty": "exclude"
  },
  {
    "id": "ai",
    "name": "藍色",
    "kana": "あいいろ",
    "ruby": [
      [
        "藍色",
        "あいいろ"
      ]
    ],
    "hex": "#2E4B71",
    "rgb": {
      "r": 46,
      "g": 75,
      "b": 113
    },
    "lab": [
      31.3581,
      1.6149,
      -25.1568
    ],
    "difficulty": "exclude"
  },
  {
    "id": "kon",
    "name": "紺色",
    "kana": "こんいろ",
    "ruby": [
      [
        "紺色",
        "こんいろ"
      ]
    ],
    "hex": "#333C5E",
    "rgb": {
      "r": 51,
      "g": 60,
      "b": 94
    },
    "lab": [
      25.9909,
      6.3626,
      -21.4214
    ],
    "difficulty": "exclude"
  },
  {
    "id": "koubai",
    "name": "紅梅色",
    "kana": "こうばいいろ",
    "ruby": [
      [
        "紅梅色",
        "こうばいいろ"
      ]
    ],
    "hex": "#F2A0A1",
    "rgb": {
      "r": 242,
      "g": 160,
      "b": 161
    },
    "lab": [
      73.9306,
      30.5937,
      12.0815
    ],
    "difficulty": "beginner"
  },
  {
    "id": "bara",
    "name": "薔薇色",
    "kana": "ばらいろ",
    "ruby": [
      [
        "薔薇色",
        "ばらいろ"
      ]
    ],
    "hex": "#E9546B",
    "rgb": {
      "r": 233,
      "g": 84,
      "b": 107
    },
    "lab": [
      56.8123,
      59.0657,
      18.6866
    ],
    "difficulty": "beginner"
  },
  {
    "id": "botan",
    "name": "牡丹色",
    "kana": "ぼたんいろ",
    "ruby": [
      [
        "牡丹色",
        "ぼたんいろ"
      ]
    ],
    "hex": "#E7609E",
    "rgb": {
      "r": 231,
      "g": 96,
      "b": 158
    },
    "lab": [
      59.7328,
      58.3272,
      -6.9907
    ],
    "difficulty": "beginner"
  },
  {
    "id": "akane",
    "name": "茜色",
    "kana": "あかねいろ",
    "ruby": [
      [
        "茜色",
        "あかねいろ"
      ]
    ],
    "hex": "#B7282E",
    "rgb": {
      "r": 183,
      "g": 40,
      "b": 46
    },
    "lab": [
      40.873,
      56.0835,
      32.9008
    ],
    "difficulty": "beginner"
  },
  {
    "id": "kaba",
    "name": "樺色",
    "kana": "かばいろ",
    "ruby": [
      [
        "樺色",
        "かばいろ"
      ]
    ],
    "hex": "#CD5E3C",
    "rgb": {
      "r": 205,
      "g": 94,
      "b": 60
    },
    "lab": [
      53.2921,
      41.7523,
      40.0861
    ],
    "difficulty": "beginner"
  },
  {
    "id": "sango",
    "name": "珊瑚色",
    "kana": "さんごいろ",
    "ruby": [
      [
        "珊瑚色",
        "さんごいろ"
      ]
    ],
    "hex": "#F5B199",
    "rgb": {
      "r": 245,
      "g": 177,
      "b": 153
    },
    "lab": [
      77.9696,
      21.7938,
      22.1035
    ],
    "difficulty": "beginner"
  },
  {
    "id": "anzu",
    "name": "杏色",
    "kana": "あんずいろ",
    "ruby": [
      [
        "杏色",
        "あんずいろ"
      ]
    ],
    "hex": "#F7B977",
    "rgb": {
      "r": 247,
      "g": 185,
      "b": 119
    },
    "lab": [
      79.5044,
      14.9598,
      42.0126
    ],
    "difficulty": "beginner"
  },
  {
    "id": "akebono",
    "name": "曙色",
    "kana": "あけぼのいろ",
    "ruby": [
      [
        "曙色",
        "あけぼのいろ"
      ]
    ],
    "hex": "#F19072",
    "rgb": {
      "r": 241,
      "g": 144,
      "b": 114
    },
    "lab": [
      69.3746,
      33.7121,
      31.6156
    ],
    "difficulty": "beginner"
  },
  {
    "id": "kohaku",
    "name": "琥珀色",
    "kana": "こはくいろ",
    "ruby": [
      [
        "琥珀色",
        "こはくいろ"
      ]
    ],
    "hex": "#BF783A",
    "rgb": {
      "r": 191,
      "g": 120,
      "b": 58
    },
    "lab": [
      56.8973,
      22.2719,
      44.5593
    ],
    "difficulty": "beginner"
  },
  {
    "id": "karashi",
    "name": "芥子色",
    "kana": "からしいろ",
    "ruby": [
      [
        "芥子色",
        "からしいろ"
      ]
    ],
    "hex": "#D0AF4C",
    "rgb": {
      "r": 208,
      "g": 175,
      "b": 76
    },
    "lab": [
      72.6238,
      0.7906,
      53.822
    ],
    "difficulty": "beginner"
  },
  {
    "id": "uguisu",
    "name": "鶯色",
    "kana": "うぐいすいろ",
    "ruby": [
      [
        "鶯色",
        "うぐいすいろ"
      ]
    ],
    "hex": "#928C36",
    "rgb": {
      "r": 146,
      "g": 140,
      "b": 54
    },
    "lab": [
      57.206,
      -9.0196,
      45.3891
    ],
    "difficulty": "beginner"
  },
  {
    "id": "moegi_ki",
    "name": "萌黄色",
    "kana": "もえぎいろ",
    "ruby": [
      [
        "萌黄色",
        "もえぎいろ"
      ]
    ],
    "hex": "#AACF53",
    "rgb": {
      "r": 170,
      "g": 207,
      "b": 83
    },
    "lab": [
      78.3426,
      -30.5488,
      56.173
    ],
    "difficulty": "beginner"
  },
  {
    "id": "matsuba",
    "name": "松葉色",
    "kana": "まつばいろ",
    "ruby": [
      [
        "松葉色",
        "まつばいろ"
      ]
    ],
    "hex": "#839B5C",
    "rgb": {
      "r": 131,
      "g": 155,
      "b": 92
    },
    "lab": [
      60.8174,
      -19.4728,
      30.2729
    ],
    "difficulty": "beginner"
  },
  {
    "id": "yanagi",
    "name": "柳色",
    "kana": "やなぎいろ",
    "ruby": [
      [
        "柳色",
        "やなぎいろ"
      ]
    ],
    "hex": "#C8D5BB",
    "rgb": {
      "r": 200,
      "g": 213,
      "b": 187
    },
    "lab": [
      83.6815,
      -9.0482,
      11.3656
    ],
    "difficulty": "beginner"
  },
  {
    "id": "tokiwa",
    "name": "常磐色",
    "kana": "ときわいろ",
    "ruby": [
      [
        "常磐色",
        "ときわいろ"
      ]
    ],
    "hex": "#007B43",
    "rgb": {
      "r": 0,
      "g": 123,
      "b": 67
    },
    "lab": [
      45.0396,
      -43.113,
      22.553
    ],
    "difficulty": "beginner"
  },
  {
    "id": "wakatake",
    "name": "若竹色",
    "kana": "わかたけいろ",
    "ruby": [
      [
        "若竹色",
        "わかたけいろ"
      ]
    ],
    "hex": "#68BE8D",
    "rgb": {
      "r": 104,
      "g": 190,
      "b": 141
    },
    "lab": [
      70.6573,
      -37.1947,
      16.8305
    ],
    "difficulty": "beginner"
  },
  {
    "id": "asamidori",
    "name": "浅緑",
    "kana": "あさみどり",
    "ruby": [
      [
        "浅緑",
        "あさみどり"
      ]
    ],
    "hex": "#88CB7F",
    "rgb": {
      "r": 136,
      "g": 203,
      "b": 127
    },
    "lab": [
      75.747,
      -35.9267,
      31.362
    ],
    "difficulty": "beginner"
  },
  {
    "id": "koke",
    "name": "苔色",
    "kana": "こけいろ",
    "ruby": [
      [
        "苔色",
        "こけいろ"
      ]
    ],
    "hex": "#69821B",
    "rgb": {
      "r": 105,
      "g": 130,
      "b": 27
    },
    "lab": [
      50.7428,
      -23.5864,
      48.7247
    ],
    "difficulty": "beginner"
  },
  {
    "id": "asagi",
    "name": "浅葱色",
    "kana": "あさぎいろ",
    "ruby": [
      [
        "浅葱色",
        "あさぎいろ"
      ]
    ],
    "hex": "#00A3AF",
    "rgb": {
      "r": 0,
      "g": 163,
      "b": 175
    },
    "lab": [
      61.0338,
      -30.5817,
      -16.2731
    ],
    "difficulty": "beginner"
  },
  {
    "id": "wasurenagusa",
    "name": "勿忘草色",
    "kana": "わすれなぐさいろ",
    "ruby": [
      [
        "勿忘草色",
        "わすれなぐさいろ"
      ]
    ],
    "hex": "#89C3EB",
    "rgb": {
      "r": 137,
      "g": 195,
      "b": 235
    },
    "lab": [
      76.2798,
      -8.5748,
      -25.7255
    ],
    "difficulty": "beginner"
  },
  {
    "id": "ruri",
    "name": "瑠璃色",
    "kana": "るりいろ",
    "ruby": [
      [
        "瑠璃色",
        "るりいろ"
      ]
    ],
    "hex": "#1E50A2",
    "rgb": {
      "r": 30,
      "g": 80,
      "b": 162
    },
    "lab": [
      35.2437,
      14.5597,
      -49.0642
    ],
    "difficulty": "beginner"
  },
  {
    "id": "gunjo",
    "name": "群青色",
    "kana": "ぐんじょういろ",
    "ruby": [
      [
        "群青色",
        "ぐんじょういろ"
      ]
    ],
    "hex": "#4C6CB3",
    "rgb": {
      "r": 76,
      "g": 108,
      "b": 179
    },
    "lab": [
      46.3316,
      10.1229,
      -41.2477
    ],
    "difficulty": "beginner"
  },
  {
    "id": "kikyo",
    "name": "桔梗色",
    "kana": "ききょういろ",
    "ruby": [
      [
        "桔梗色",
        "ききょういろ"
      ]
    ],
    "hex": "#5654A2",
    "rgb": {
      "r": 86,
      "g": 84,
      "b": 162
    },
    "lab": [
      39.4574,
      22.0147,
      -42.1297
    ],
    "difficulty": "beginner"
  },
  {
    "id": "fuji",
    "name": "藤色",
    "kana": "ふじいろ",
    "ruby": [
      [
        "藤色",
        "ふじいろ"
      ]
    ],
    "hex": "#BBBCDE",
    "rgb": {
      "r": 187,
      "g": 188,
      "b": 222
    },
    "lab": [
      77.1638,
      6.4736,
      -17.072
    ],
    "difficulty": "beginner"
  },
  {
    "id": "karakurenai",
    "name": "韓紅花",
    "kana": "からくれない",
    "ruby": [
      [
        "韓紅花",
        "からくれない"
      ]
    ],
    "hex": "#E95464",
    "rgb": {
      "r": 233,
      "g": 84,
      "b": 100
    },
    "lab": [
      56.6733,
      58.5474,
      22.5995
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "ikkonzome",
    "name": "一斤染",
    "kana": "いっこんぞめ",
    "ruby": [
      [
        "一斤染",
        "いっこんぞめ"
      ]
    ],
    "hex": "#F5B1AA",
    "rgb": {
      "r": 245,
      "g": 177,
      "b": 170
    },
    "lab": [
      78.3231,
      23.8622,
      13.424
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "toki",
    "name": "鴇色",
    "kana": "ときいろ",
    "ruby": [
      [
        "鴇色",
        "ときいろ"
      ]
    ],
    "hex": "#F4B3C2",
    "rgb": {
      "r": 244,
      "g": 179,
      "b": 194
    },
    "lab": [
      79.2547,
      25.7539,
      1.7446
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "nadeshiko",
    "name": "撫子色",
    "kana": "なでしこいろ",
    "ruby": [
      [
        "撫子色",
        "なでしこいろ"
      ]
    ],
    "hex": "#EEBBCB",
    "rgb": {
      "r": 238,
      "g": 187,
      "b": 203
    },
    "lab": [
      80.7566,
      20.7561,
      -0.9986
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "haizakura",
    "name": "灰桜",
    "kana": "はいざくら",
    "ruby": [
      [
        "灰桜",
        "はいざくら"
      ]
    ],
    "hex": "#E8D3D1",
    "rgb": {
      "r": 232,
      "g": 211,
      "b": 209
    },
    "lab": [
      86.1806,
      6.9343,
      3.629
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "usubenifuji",
    "name": "淡紅藤",
    "kana": "うすべにふじ",
    "ruby": [
      [
        "淡紅藤",
        "うすべにふじ"
      ]
    ],
    "hex": "#E6CDE3",
    "rgb": {
      "r": 230,
      "g": 205,
      "b": 227
    },
    "lab": [
      85.0131,
      12.5078,
      -7.6569
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "sekichiku",
    "name": "石竹色",
    "kana": "せきちくいろ",
    "ruby": [
      [
        "石竹色",
        "せきちくいろ"
      ]
    ],
    "hex": "#E597B2",
    "rgb": {
      "r": 229,
      "g": 151,
      "b": 178
    },
    "lab": [
      70.8769,
      32.9339,
      -1.9086
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "tsutsuji",
    "name": "躑躅色",
    "kana": "つつじいろ",
    "ruby": [
      [
        "躑躅色",
        "つつじいろ"
      ]
    ],
    "hex": "#E95295",
    "rgb": {
      "r": 233,
      "g": 82,
      "b": 149
    },
    "lab": [
      57.591,
      63.783,
      -4.8915
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "kokihi",
    "name": "深緋",
    "kana": "こきひ",
    "ruby": [
      [
        "深緋",
        "こきひ"
      ]
    ],
    "hex": "#C9171E",
    "rgb": {
      "r": 201,
      "g": 23,
      "b": 30
    },
    "lab": [
      42.9558,
      64.6567,
      45.0686
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "suou",
    "name": "蘇芳",
    "kana": "すおう",
    "ruby": [
      [
        "蘇芳",
        "すおう"
      ]
    ],
    "hex": "#9E3D3F",
    "rgb": {
      "r": 158,
      "g": 61,
      "b": 63
    },
    "lab": [
      39.5259,
      40.5314,
      19.8775
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "shinshu",
    "name": "真朱",
    "kana": "しんしゅ",
    "ruby": [
      [
        "真朱",
        "しんしゅ"
      ]
    ],
    "hex": "#EC6D71",
    "rgb": {
      "r": 236,
      "g": 109,
      "b": 113
    },
    "lab": [
      61.6261,
      49.3747,
      21.8078
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "tobi",
    "name": "鳶色",
    "kana": "とびいろ",
    "ruby": [
      [
        "鳶色",
        "とびいろ"
      ]
    ],
    "hex": "#954E2A",
    "rgb": {
      "r": 149,
      "g": 78,
      "b": 42
    },
    "lab": [
      41.2277,
      26.7235,
      33.9498
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "bengara",
    "name": "弁柄色",
    "kana": "べんがらいろ",
    "ruby": [
      [
        "弁柄色",
        "べんがらいろ"
      ]
    ],
    "hex": "#8F2E14",
    "rgb": {
      "r": 143,
      "g": 46,
      "b": 20
    },
    "lab": [
      33.6601,
      39.758,
      37.4484
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "ebicha",
    "name": "海老茶",
    "kana": "えびちゃ",
    "ruby": [
      [
        "海老茶",
        "えびちゃ"
      ]
    ],
    "hex": "#773C30",
    "rgb": {
      "r": 119,
      "g": 60,
      "b": 48
    },
    "lab": [
      32.6306,
      24.507,
      19.0419
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "kakishibu",
    "name": "柿渋色",
    "kana": "かきしぶいろ",
    "ruby": [
      [
        "柿渋色",
        "かきしぶいろ"
      ]
    ],
    "hex": "#BD6856",
    "rgb": {
      "r": 189,
      "g": 104,
      "b": 86
    },
    "lab": [
      53.3782,
      32.1298,
      25.1412
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "kanzou",
    "name": "萱草色",
    "kana": "かんぞういろ",
    "ruby": [
      [
        "萱草色",
        "かんぞういろ"
      ]
    ],
    "hex": "#F8B862",
    "rgb": {
      "r": 248,
      "g": 184,
      "b": 98
    },
    "lab": [
      79.1124,
      14.2771,
      51.961
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "kouji",
    "name": "柑子色",
    "kana": "こうじいろ",
    "ruby": [
      [
        "柑子色",
        "こうじいろ"
      ]
    ],
    "hex": "#F6AD49",
    "rgb": {
      "r": 246,
      "g": 173,
      "b": 73
    },
    "lab": [
      76.0481,
      17.755,
      59.9843
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "kincha",
    "name": "金茶",
    "kana": "きんちゃ",
    "ruby": [
      [
        "金茶",
        "きんちゃ"
      ]
    ],
    "hex": "#F39800",
    "rgb": {
      "r": 243,
      "g": 152,
      "b": 0
    },
    "lab": [
      70.5361,
      25.7095,
      75.3791
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "benikaba",
    "name": "紅樺色",
    "kana": "べにかばいろ",
    "ruby": [
      [
        "紅樺色",
        "べにかばいろ"
      ]
    ],
    "hex": "#BB5548",
    "rgb": {
      "r": 187,
      "g": 85,
      "b": 72
    },
    "lab": [
      48.9243,
      40.1447,
      27.4729
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "hiwada",
    "name": "檜皮色",
    "kana": "ひわだいろ",
    "ruby": [
      [
        "檜皮色",
        "ひわだいろ"
      ]
    ],
    "hex": "#965036",
    "rgb": {
      "r": 150,
      "g": 80,
      "b": 54
    },
    "lab": [
      41.9837,
      26.7988,
      28.1073
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "akasabi",
    "name": "赤錆色",
    "kana": "あかさびいろ",
    "ruby": [
      [
        "赤錆色",
        "あかさびいろ"
      ]
    ],
    "hex": "#8A3319",
    "rgb": {
      "r": 138,
      "g": 51,
      "b": 25
    },
    "lab": [
      33.6533,
      35.7029,
      34.5683
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "susutake",
    "name": "煤竹色",
    "kana": "すすたけいろ",
    "ruby": [
      [
        "煤竹色",
        "すすたけいろ"
      ]
    ],
    "hex": "#6F514C",
    "rgb": {
      "r": 111,
      "g": 81,
      "b": 76
    },
    "lab": [
      37.457,
      11.7789,
      7.8588
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "sencha",
    "name": "煎茶色",
    "kana": "せんちゃいろ",
    "ruby": [
      [
        "煎茶色",
        "せんちゃいろ"
      ]
    ],
    "hex": "#8C6450",
    "rgb": {
      "r": 140,
      "g": 100,
      "b": 80
    },
    "lab": [
      46.0019,
      13.4713,
      17.7319
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "nikkei",
    "name": "肉桂色",
    "kana": "にっけいいろ",
    "ruby": [
      [
        "肉桂色",
        "にっけいいろ"
      ]
    ],
    "hex": "#DD7A56",
    "rgb": {
      "r": 221,
      "g": 122,
      "b": 86
    },
    "lab": [
      61.6259,
      35.2317,
      36.4767
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "shinonome",
    "name": "東雲色",
    "kana": "しののめいろ",
    "ruby": [
      [
        "東雲色",
        "しののめいろ"
      ]
    ],
    "hex": "#F19072",
    "rgb": {
      "r": 241,
      "g": 144,
      "b": 114
    },
    "lab": [
      69.3746,
      33.7121,
      31.6156
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "kuchiba",
    "name": "朽葉色",
    "kana": "くちばいろ",
    "ruby": [
      [
        "朽葉色",
        "くちばいろ"
      ]
    ],
    "hex": "#D3A243",
    "rgb": {
      "r": 211,
      "g": 162,
      "b": 67
    },
    "lab": [
      69.539,
      8.4727,
      54.6166
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "rakuda",
    "name": "駱駝色",
    "kana": "らくだいろ",
    "ruby": [
      [
        "駱駝色",
        "らくだいろ"
      ]
    ],
    "hex": "#BF794E",
    "rgb": {
      "r": 191,
      "g": 121,
      "b": 78
    },
    "lab": [
      57.3703,
      23.0441,
      34.7095
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "kareiro",
    "name": "枯色",
    "kana": "かれいろ",
    "ruby": [
      [
        "枯色",
        "かれいろ"
      ]
    ],
    "hex": "#E0C38C",
    "rgb": {
      "r": 224,
      "g": 195,
      "b": 140
    },
    "lab": [
      80.0518,
      2.6159,
      31.4437
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "ukon",
    "name": "鬱金色",
    "kana": "うこんいろ",
    "ruby": [
      [
        "鬱金色",
        "うこんいろ"
      ]
    ],
    "hex": "#FABF14",
    "rgb": {
      "r": 250,
      "g": 191,
      "b": 20
    },
    "lab": [
      80.5385,
      8.4356,
      80.228
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "kuchinashi",
    "name": "梔子色",
    "kana": "くちなしいろ",
    "ruby": [
      [
        "梔子色",
        "くちなしいろ"
      ]
    ],
    "hex": "#FBCA4D",
    "rgb": {
      "r": 251,
      "g": 202,
      "b": 77
    },
    "lab": [
      83.5948,
      4.9196,
      66.2691
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "torinoko",
    "name": "鳥の子色",
    "kana": "とりのこいろ",
    "ruby": [
      [
        "鳥",
        "とり"
      ],
      "の",
      [
        "子色",
        "こいろ"
      ]
    ],
    "hex": "#FFF1CF",
    "rgb": {
      "r": 255,
      "g": 241,
      "b": 207
    },
    "lab": [
      95.4453,
      -0.623,
      18.1364
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "mushiguri",
    "name": "蒸栗色",
    "kana": "むしぐりいろ",
    "ruby": [
      [
        "蒸栗色",
        "むしぐりいろ"
      ]
    ],
    "hex": "#EBE1A9",
    "rgb": {
      "r": 235,
      "g": 225,
      "b": 169
    },
    "lab": [
      89.1011,
      -5.0691,
      28.6939
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "ominaeshi",
    "name": "女郎花",
    "kana": "おみなえし",
    "ruby": [
      [
        "女郎花",
        "おみなえし"
      ]
    ],
    "hex": "#F2F2B0",
    "rgb": {
      "r": 242,
      "g": 242,
      "b": 176
    },
    "lab": [
      94.1056,
      -10.0901,
      31.9606
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "nataneyu",
    "name": "菜種油色",
    "kana": "なたねゆいろ",
    "ruby": [
      [
        "菜種油色",
        "なたねゆいろ"
      ]
    ],
    "hex": "#A69425",
    "rgb": {
      "r": 166,
      "g": 148,
      "b": 37
    },
    "lab": [
      61.152,
      -5.29,
      56.8074
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "karekusa",
    "name": "枯草色",
    "kana": "かれくさいろ",
    "ruby": [
      [
        "枯草色",
        "かれくさいろ"
      ]
    ],
    "hex": "#E4DC8A",
    "rgb": {
      "r": 228,
      "g": 220,
      "b": 138
    },
    "lab": [
      86.7594,
      -8.8853,
      41.2425
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "kinari",
    "name": "生成り色",
    "kana": "きなりいろ",
    "ruby": [
      [
        "生成",
        "きな"
      ],
      "り",
      [
        "色",
        "いろ"
      ]
    ],
    "hex": "#FBF6E8",
    "rgb": {
      "r": 251,
      "g": 246,
      "b": 232
    },
    "lab": [
      96.9214,
      -0.6957,
      7.3191
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "kuwazome",
    "name": "桑染",
    "kana": "くわぞめ",
    "ruby": [
      [
        "桑染",
        "くわぞめ"
      ]
    ],
    "hex": "#C5A059",
    "rgb": {
      "r": 197,
      "g": 160,
      "b": 89
    },
    "lab": [
      67.8251,
      5.0837,
      41.7795
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "rokusho",
    "name": "緑青色",
    "kana": "ろくしょういろ",
    "ruby": [
      [
        "緑青色",
        "ろくしょういろ"
      ]
    ],
    "hex": "#47885E",
    "rgb": {
      "r": 71,
      "g": 136,
      "b": 94
    },
    "lab": [
      51.5591,
      -30.8291,
      16.2785
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "chitosemidori",
    "name": "千歳緑",
    "kana": "ちとせみどり",
    "ruby": [
      [
        "千歳緑",
        "ちとせみどり"
      ]
    ],
    "hex": "#316745",
    "rgb": {
      "r": 49,
      "g": 103,
      "b": 69
    },
    "lab": [
      39.2118,
      -26.5142,
      13.8275
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "aotake",
    "name": "青竹色",
    "kana": "あおたけいろ",
    "ruby": [
      [
        "青竹色",
        "あおたけいろ"
      ]
    ],
    "hex": "#7EBEAB",
    "rgb": {
      "r": 126,
      "g": 190,
      "b": 171
    },
    "lab": [
      72.3625,
      -24.6688,
      3.1085
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "seiji",
    "name": "青磁色",
    "kana": "せいじいろ",
    "ruby": [
      [
        "青磁色",
        "せいじいろ"
      ]
    ],
    "hex": "#7EBEA5",
    "rgb": {
      "r": 126,
      "g": 190,
      "b": 165
    },
    "lab": [
      72.2133,
      -25.9673,
      6.1611
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "moegi_negi",
    "name": "萌葱色",
    "kana": "もえぎいろ",
    "ruby": [
      [
        "萌葱色",
        "もえぎいろ"
      ]
    ],
    "hex": "#006E54",
    "rgb": {
      "r": 0,
      "g": 110,
      "b": 84
    },
    "lab": [
      40.882,
      -33.8632,
      6.9923
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "mizuasagi",
    "name": "水浅葱",
    "kana": "みずあさぎ",
    "ruby": [
      [
        "水浅葱",
        "みずあさぎ"
      ]
    ],
    "hex": "#80ABA9",
    "rgb": {
      "r": 128,
      "g": 171,
      "b": 169
    },
    "lab": [
      66.9594,
      -14.8062,
      -3.673
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "shinbashi",
    "name": "新橋色",
    "kana": "しんばしいろ",
    "ruby": [
      [
        "新橋色",
        "しんばしいろ"
      ]
    ],
    "hex": "#59B9C6",
    "rgb": {
      "r": 89,
      "g": 185,
      "b": 198
    },
    "lab": [
      70.103,
      -24.5428,
      -15.1869
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "nando",
    "name": "納戸色",
    "kana": "なんどいろ",
    "ruby": [
      [
        "納戸色",
        "なんどいろ"
      ]
    ],
    "hex": "#008899",
    "rgb": {
      "r": 0,
      "g": 136,
      "b": 153
    },
    "lab": [
      51.7311,
      -24.464,
      -17.8444
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "tsuyukusa",
    "name": "露草色",
    "kana": "つゆくさいろ",
    "ruby": [
      [
        "露草色",
        "つゆくさいろ"
      ]
    ],
    "hex": "#38A1DB",
    "rgb": {
      "r": 56,
      "g": 161,
      "b": 219
    },
    "lab": [
      62.8788,
      -10.6756,
      -37.9551
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "hanada",
    "name": "縹色",
    "kana": "はなだいろ",
    "ruby": [
      [
        "縹色",
        "はなだいろ"
      ]
    ],
    "hex": "#2792C3",
    "rgb": {
      "r": 39,
      "g": 146,
      "b": 195
    },
    "lab": [
      57.0039,
      -12.5833,
      -33.7261
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "koiai",
    "name": "濃藍",
    "kana": "こいあい",
    "ruby": [
      [
        "濃藍",
        "こいあい"
      ]
    ],
    "hex": "#0F2350",
    "rgb": {
      "r": 15,
      "g": 35,
      "b": 80
    },
    "lab": [
      14.8585,
      10.4592,
      -29.9754
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "konjo",
    "name": "紺青",
    "kana": "こんじょう",
    "ruby": [
      [
        "紺青",
        "こんじょう"
      ]
    ],
    "hex": "#192F60",
    "rgb": {
      "r": 25,
      "g": 47,
      "b": 96
    },
    "lab": [
      20.3767,
      9.9924,
      -31.7471
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "fujimurasaki",
    "name": "藤紫",
    "kana": "ふじむらさき",
    "ruby": [
      [
        "藤紫",
        "ふじむらさき"
      ]
    ],
    "hex": "#A59ACA",
    "rgb": {
      "r": 165,
      "g": 154,
      "b": 202
    },
    "lab": [
      66.0392,
      13.8538,
      -23.162
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "edomurasaki",
    "name": "江戸紫",
    "kana": "えどむらさき",
    "ruby": [
      [
        "江戸紫",
        "えどむらさき"
      ]
    ],
    "hex": "#745399",
    "rgb": {
      "r": 116,
      "g": 83,
      "b": 153
    },
    "lab": [
      41.5314,
      28.3513,
      -33.2797
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "umemurasaki",
    "name": "梅紫",
    "kana": "うめむらさき",
    "ruby": [
      [
        "梅紫",
        "うめむらさき"
      ]
    ],
    "hex": "#AA4C8F",
    "rgb": {
      "r": 170,
      "g": 76,
      "b": 143
    },
    "lab": [
      46.5784,
      46.8222,
      -18.8964
    ],
    "difficulty": "intermediate"
  },
  {
    "id": "arazome",
    "name": "退紅",
    "kana": "あらぞめ",
    "ruby": [
      [
        "退紅",
        "あらぞめ"
      ]
    ],
    "hex": "#D69090",
    "rgb": {
      "r": 214,
      "g": 144,
      "b": 144
    },
    "lab": [
      66.7175,
      26.5216,
      10.8637
    ],
    "difficulty": "advanced"
  },
  {
    "id": "kuriume",
    "name": "栗梅",
    "kana": "くりうめ",
    "ruby": [
      [
        "栗梅",
        "くりうめ"
      ]
    ],
    "hex": "#852E19",
    "rgb": {
      "r": 133,
      "g": 46,
      "b": 25
    },
    "lab": [
      31.8348,
      36.1898,
      32.4579
    ],
    "difficulty": "advanced"
  },
  {
    "id": "danjurocha",
    "name": "団十郎茶",
    "kana": "だんじゅうろうちゃ",
    "ruby": [
      [
        "団十郎茶",
        "だんじゅうろうちゃ"
      ]
    ],
    "hex": "#9F563A",
    "rgb": {
      "r": 159,
      "g": 86,
      "b": 58
    },
    "lab": [
      44.7081,
      27.5233,
      29.4154
    ],
    "difficulty": "advanced"
  },
  {
    "id": "beniebicha",
    "name": "紅海老茶",
    "kana": "べにえびちゃ",
    "ruby": [
      [
        "紅海老茶",
        "べにえびちゃ"
      ]
    ],
    "hex": "#A73836",
    "rgb": {
      "r": 167,
      "g": 56,
      "b": 54
    },
    "lab": [
      40.1022,
      45.4087,
      26.4505
    ],
    "difficulty": "advanced"
  },
  {
    "id": "entan",
    "name": "鉛丹色",
    "kana": "えんたんいろ",
    "ruby": [
      [
        "鉛丹色",
        "えんたんいろ"
      ]
    ],
    "hex": "#EC6D51",
    "rgb": {
      "r": 236,
      "g": 109,
      "b": 81
    },
    "lab": [
      61.1063,
      47.1177,
      39.0548
    ],
    "difficulty": "advanced"
  },
  {
    "id": "ouni",
    "name": "黄丹",
    "kana": "おうに",
    "ruby": [
      [
        "黄丹",
        "おうに"
      ]
    ],
    "hex": "#EE7948",
    "rgb": {
      "r": 238,
      "g": 121,
      "b": 72
    },
    "lab": [
      63.6105,
      41.4925,
      46.7534
    ],
    "difficulty": "advanced"
  },
  {
    "id": "soho",
    "name": "赭",
    "kana": "そほ",
    "ruby": [
      [
        "赭",
        "そほ"
      ]
    ],
    "hex": "#AB6953",
    "rgb": {
      "r": 171,
      "g": 105,
      "b": 83
    },
    "lab": [
      51.1377,
      24.0267,
      23.4863
    ],
    "difficulty": "advanced"
  },
  {
    "id": "beniukon",
    "name": "紅鬱金",
    "kana": "べにうこん",
    "ruby": [
      [
        "紅鬱金",
        "べにうこん"
      ]
    ],
    "hex": "#CB8347",
    "rgb": {
      "r": 203,
      "g": 131,
      "b": 71
    },
    "lab": [
      61.1218,
      22.1127,
      43.1936
    ],
    "difficulty": "advanced"
  },
  {
    "id": "kourozen",
    "name": "黄櫨染",
    "kana": "こうろぜん",
    "ruby": [
      [
        "黄櫨染",
        "こうろぜん"
      ]
    ],
    "hex": "#B7282E",
    "rgb": {
      "r": 183,
      "g": 40,
      "b": 46
    },
    "lab": [
      40.873,
      56.0835,
      32.9008
    ],
    "difficulty": "advanced"
  },
  {
    "id": "edocha",
    "name": "江戸茶",
    "kana": "えどちゃ",
    "ruby": [
      [
        "江戸茶",
        "えどちゃ"
      ]
    ],
    "hex": "#CD8C5C",
    "rgb": {
      "r": 205,
      "g": 140,
      "b": 92
    },
    "lab": [
      63.7629,
      19.5878,
      35.4443
    ],
    "difficulty": "advanced"
  },
  {
    "id": "kabacha",
    "name": "樺茶色",
    "kana": "かばちゃいろ",
    "ruby": [
      [
        "樺茶色",
        "かばちゃいろ"
      ]
    ],
    "hex": "#726250",
    "rgb": {
      "r": 114,
      "g": 98,
      "b": 80
    },
    "lab": [
      42.6007,
      3.3991,
      12.6284
    ],
    "difficulty": "advanced"
  },
  {
    "id": "sensaicha",
    "name": "仙斎茶",
    "kana": "せんさいちゃ",
    "ruby": [
      [
        "仙斎茶",
        "せんさいちゃ"
      ]
    ],
    "hex": "#474B42",
    "rgb": {
      "r": 71,
      "g": 75,
      "b": 66
    },
    "lab": [
      31.266,
      -3.5706,
      4.8077
    ],
    "difficulty": "advanced"
  },
  {
    "id": "kobicha",
    "name": "媚茶",
    "kana": "こびちゃ",
    "ruby": [
      [
        "媚茶",
        "こびちゃ"
      ]
    ],
    "hex": "#716246",
    "rgb": {
      "r": 113,
      "g": 98,
      "b": 70
    },
    "lab": [
      42.2905,
      1.5406,
      18.1708
    ],
    "difficulty": "advanced"
  },
  {
    "id": "benihiwada",
    "name": "紅檜皮",
    "kana": "べにひわだ",
    "ruby": [
      [
        "紅檜皮",
        "べにひわだ"
      ]
    ],
    "hex": "#7B4741",
    "rgb": {
      "r": 123,
      "g": 71,
      "b": 65
    },
    "lab": [
      36.1763,
      21.5123,
      13.1922
    ],
    "difficulty": "advanced"
  },
  {
    "id": "shishiiro",
    "name": "宍色",
    "kana": "ししいろ",
    "ruby": [
      [
        "宍色",
        "ししいろ"
      ]
    ],
    "hex": "#EFAB93",
    "rgb": {
      "r": 239,
      "g": 171,
      "b": 147
    },
    "lab": [
      75.8149,
      21.9806,
      22.2836
    ],
    "difficulty": "advanced"
  },
  {
    "id": "tonoko",
    "name": "砥粉色",
    "kana": "とのこいろ",
    "ruby": [
      [
        "砥粉色",
        "とのこいろ"
      ]
    ],
    "hex": "#F4DDA5",
    "rgb": {
      "r": 244,
      "g": 221,
      "b": 165
    },
    "lab": [
      88.7638,
      -0.1268,
      30.4222
    ],
    "difficulty": "advanced"
  },
  {
    "id": "chouji",
    "name": "丁子色",
    "kana": "ちょうじいろ",
    "ruby": [
      [
        "丁子色",
        "ちょうじいろ"
      ]
    ],
    "hex": "#EFCD9A",
    "rgb": {
      "r": 239,
      "g": 205,
      "b": 154
    },
    "lab": [
      84.1472,
      4.8855,
      29.8422
    ],
    "difficulty": "advanced"
  },
  {
    "id": "choujicha",
    "name": "丁子茶",
    "kana": "ちょうじちゃ",
    "ruby": [
      [
        "丁子茶",
        "ちょうじちゃ"
      ]
    ],
    "hex": "#B4866B",
    "rgb": {
      "r": 180,
      "g": 134,
      "b": 107
    },
    "lab": [
      59.7229,
      14.0497,
      21.4123
    ],
    "difficulty": "advanced"
  },
  {
    "id": "fushizome",
    "name": "柴染",
    "kana": "ふしぞめ",
    "ruby": [
      [
        "柴染",
        "ふしぞめ"
      ]
    ],
    "hex": "#B28C6E",
    "rgb": {
      "r": 178,
      "g": 140,
      "b": 110
    },
    "lab": [
      61.088,
      10.2377,
      21.5333
    ],
    "difficulty": "advanced"
  },
  {
    "id": "taisha",
    "name": "代赭",
    "kana": "たいしゃ",
    "ruby": [
      [
        "代赭",
        "たいしゃ"
      ]
    ],
    "hex": "#BB5535",
    "rgb": {
      "r": 187,
      "g": 85,
      "b": 53
    },
    "lab": [
      48.6631,
      38.9986,
      37.8862
    ],
    "difficulty": "advanced"
  },
  {
    "id": "kariyasu",
    "name": "刈安色",
    "kana": "かりやすいろ",
    "ruby": [
      [
        "刈安色",
        "かりやすいろ"
      ]
    ],
    "hex": "#F5E56B",
    "rgb": {
      "r": 245,
      "g": 229,
      "b": 107
    },
    "lab": [
      90.098,
      -9.4016,
      60.3345
    ],
    "difficulty": "advanced"
  },
  {
    "id": "uguisucha",
    "name": "鶯茶",
    "kana": "うぐいすちゃ",
    "ruby": [
      [
        "鶯茶",
        "うぐいすちゃ"
      ]
    ],
    "hex": "#715C1F",
    "rgb": {
      "r": 113,
      "g": 92,
      "b": 31
    },
    "lab": [
      40.0226,
      1.3342,
      36.8835
    ],
    "difficulty": "advanced"
  },
  {
    "id": "rikancha",
    "name": "璃寛茶",
    "kana": "りかんちゃ",
    "ruby": [
      [
        "璃寛茶",
        "りかんちゃ"
      ]
    ],
    "hex": "#6A5D21",
    "rgb": {
      "r": 106,
      "g": 93,
      "b": 33
    },
    "lab": [
      39.5858,
      -2.5081,
      35.2396
    ],
    "difficulty": "advanced"
  },
  {
    "id": "aikobicha",
    "name": "藍媚茶",
    "kana": "あいこびちゃ",
    "ruby": [
      [
        "藍媚茶",
        "あいこびちゃ"
      ]
    ],
    "hex": "#555647",
    "rgb": {
      "r": 85,
      "g": 86,
      "b": 71
    },
    "lab": [
      36.0648,
      -3.3818,
      8.6194
    ],
    "difficulty": "advanced"
  },
  {
    "id": "miru",
    "name": "海松色",
    "kana": "みるいろ",
    "ruby": [
      [
        "海松色",
        "みるいろ"
      ]
    ],
    "hex": "#726D40",
    "rgb": {
      "r": 114,
      "g": 109,
      "b": 64
    },
    "lab": [
      45.4766,
      -5.184,
      25.7966
    ],
    "difficulty": "advanced"
  },
  {
    "id": "kihada",
    "name": "黄蘗色",
    "kana": "きはだいろ",
    "ruby": [
      [
        "黄蘗色",
        "きはだいろ"
      ]
    ],
    "hex": "#FEF263",
    "rgb": {
      "r": 254,
      "g": 242,
      "b": 99
    },
    "lab": [
      94.089,
      -12.7301,
      68.4001
    ],
    "difficulty": "advanced"
  },
  {
    "id": "usuki",
    "name": "浅黄",
    "kana": "うすき",
    "ruby": [
      [
        "浅黄",
        "うすき"
      ]
    ],
    "hex": "#EDD3A1",
    "rgb": {
      "r": 237,
      "g": 211,
      "b": 161
    },
    "lab": [
      85.5889,
      1.8481,
      28.1117
    ],
    "difficulty": "advanced"
  },
  {
    "id": "rikyucha",
    "name": "利休茶",
    "kana": "りきゅうちゃ",
    "ruby": [
      [
        "利休茶",
        "りきゅうちゃ"
      ]
    ],
    "hex": "#888E7E",
    "rgb": {
      "r": 136,
      "g": 142,
      "b": 126
    },
    "lab": [
      58.1191,
      -5.2521,
      7.7776
    ],
    "difficulty": "advanced"
  },
  {
    "id": "rokoucha",
    "name": "路考茶",
    "kana": "ろこうちゃ",
    "ruby": [
      [
        "路考茶",
        "ろこうちゃ"
      ]
    ],
    "hex": "#8C7042",
    "rgb": {
      "r": 140,
      "g": 112,
      "b": 66
    },
    "lab": [
      48.9557,
      4.9723,
      29.5894
    ],
    "difficulty": "advanced"
  },
  {
    "id": "akuiro",
    "name": "灰汁色",
    "kana": "あくいろ",
    "ruby": [
      [
        "灰汁色",
        "あくいろ"
      ]
    ],
    "hex": "#9E9478",
    "rgb": {
      "r": 158,
      "g": 148,
      "b": 120
    },
    "lab": [
      61.4861,
      -0.98,
      16.1673
    ],
    "difficulty": "advanced"
  },
  {
    "id": "namakabe",
    "name": "生壁色",
    "kana": "なまかべいろ",
    "ruby": [
      [
        "生壁色",
        "なまかべいろ"
      ]
    ],
    "hex": "#94846A",
    "rgb": {
      "r": 148,
      "g": 132,
      "b": 106
    },
    "lab": [
      55.927,
      1.8443,
      16.2768
    ],
    "difficulty": "advanced"
  },
  {
    "id": "yanaginezu",
    "name": "柳鼠",
    "kana": "やなぎねず",
    "ruby": [
      [
        "柳鼠",
        "やなぎねず"
      ]
    ],
    "hex": "#C8D5BB",
    "rgb": {
      "r": 200,
      "g": 213,
      "b": 187
    },
    "lab": [
      83.6815,
      -9.0482,
      11.3656
    ],
    "difficulty": "advanced"
  },
  {
    "id": "hiwa",
    "name": "鶸色",
    "kana": "ひわいろ",
    "ruby": [
      [
        "鶸色",
        "ひわいろ"
      ]
    ],
    "hex": "#D7CF3A",
    "rgb": {
      "r": 215,
      "g": 207,
      "b": 58
    },
    "lab": [
      81.5001,
      -13.6853,
      70.201
    ],
    "difficulty": "advanced"
  },
  {
    "id": "sabiseiji",
    "name": "錆青磁",
    "kana": "さびせいじ",
    "ruby": [
      [
        "錆青磁",
        "さびせいじ"
      ]
    ],
    "hex": "#A6C8B2",
    "rgb": {
      "r": 166,
      "g": 200,
      "b": 178
    },
    "lab": [
      77.6553,
      -15.6878,
      7.2473
    ],
    "difficulty": "advanced"
  },
  {
    "id": "rikyunezu",
    "name": "利休鼠",
    "kana": "りきゅうねず",
    "ruby": [
      [
        "利休鼠",
        "りきゅうねず"
      ]
    ],
    "hex": "#888E7E",
    "rgb": {
      "r": 136,
      "g": 142,
      "b": 126
    },
    "lab": [
      58.1191,
      -5.2521,
      7.7776
    ],
    "difficulty": "advanced"
  },
  {
    "id": "urahayanagi",
    "name": "裏葉柳",
    "kana": "うらはやなぎ",
    "ruby": [
      [
        "裏葉柳",
        "うらはやなぎ"
      ]
    ],
    "hex": "#C1D8AC",
    "rgb": {
      "r": 193,
      "g": 216,
      "b": 172
    },
    "lab": [
      83.6667,
      -15.499,
      19.1818
    ],
    "difficulty": "advanced"
  },
  {
    "id": "tetsu",
    "name": "鉄色",
    "kana": "てついろ",
    "ruby": [
      [
        "鉄色",
        "てついろ"
      ]
    ],
    "hex": "#005243",
    "rgb": {
      "r": 0,
      "g": 82,
      "b": 67
    },
    "lab": [
      30.4948,
      -26.059,
      2.6463
    ],
    "difficulty": "advanced"
  },
  {
    "id": "kamenozoki",
    "name": "瓶覗",
    "kana": "かめのぞき",
    "ruby": [
      [
        "瓶覗",
        "かめのぞき"
      ]
    ],
    "hex": "#A2D7DD",
    "rgb": {
      "r": 162,
      "g": 215,
      "b": 221
    },
    "lab": [
      82.647,
      -15.6152,
      -8.4978
    ],
    "difficulty": "advanced"
  },
  {
    "id": "tetsuonando",
    "name": "鉄御納戸",
    "kana": "てつおなんど",
    "ruby": [
      [
        "鉄御納戸",
        "てつおなんど"
      ]
    ],
    "hex": "#455765",
    "rgb": {
      "r": 69,
      "g": 87,
      "b": 101
    },
    "lab": [
      36.0244,
      -3.2134,
      -10.3214
    ],
    "difficulty": "advanced"
  },
  {
    "id": "omeshicha",
    "name": "御召茶",
    "kana": "おめしちゃ",
    "ruby": [
      [
        "御召茶",
        "おめしちゃ"
      ]
    ],
    "hex": "#43676B",
    "rgb": {
      "r": 67,
      "g": 103,
      "b": 107
    },
    "lab": [
      41.1441,
      -11.7095,
      -6.3457
    ],
    "difficulty": "advanced"
  },
  {
    "id": "rurikon",
    "name": "瑠璃紺",
    "kana": "るりこん",
    "ruby": [
      [
        "瑠璃紺",
        "るりこん"
      ]
    ],
    "hex": "#19448E",
    "rgb": {
      "r": 25,
      "g": 68,
      "b": 142
    },
    "lab": [
      30.14,
      14.128,
      -45.182
    ],
    "difficulty": "advanced"
  },
  {
    "id": "keshimurasaki",
    "name": "滅紫",
    "kana": "けしむらさき",
    "ruby": [
      [
        "滅紫",
        "けしむらさき"
      ]
    ],
    "hex": "#594255",
    "rgb": {
      "r": 89,
      "g": 66,
      "b": 85
    },
    "lab": [
      31.0586,
      13.5811,
      -7.493
    ],
    "difficulty": "advanced"
  },
  {
    "id": "hatoba",
    "name": "鳩羽色",
    "kana": "はとばいろ",
    "ruby": [
      [
        "鳩羽色",
        "はとばいろ"
      ]
    ],
    "hex": "#95859C",
    "rgb": {
      "r": 149,
      "g": 133,
      "b": 156
    },
    "lab": [
      57.622,
      10.4598,
      -10.0299
    ],
    "difficulty": "advanced"
  }
];

  const DIFFICULTY_ORDER = ["beginner", "intermediate", "advanced"];
  const ROUND_DIFFICULTIES = [
    "beginner",
    "intermediate",
    "intermediate",
    "advanced",
    "advanced",
  ];
  const MIN_PALETTE_DELTA_E00 = 8.0;
  const FALLBACK_PALETTE_DELTA_E00 = 6.0;

  function srgbToLinear(u) {
    const x = u / 255;
    return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  }

  function rgbToLab(r, g, b) {
    const lr = srgbToLinear(r);
    const lg = srgbToLinear(g);
    const lb = srgbToLinear(b);
    const x = (0.4124564 * lr + 0.3575761 * lg + 0.1804375 * lb) / 0.95047;
    const y = (0.2126729 * lr + 0.7151522 * lg + 0.0721750 * lb) / 1.00000;
    const z = (0.0193339 * lr + 0.1191920 * lg + 0.9503041 * lb) / 1.08883;
    const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
    const fx = f(x);
    const fy = f(y);
    const fz = f(z);
    return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
  }

  function ciede2000(lab1, lab2) {
    const [L1, a1, b1] = lab1;
    const [L2, a2, b2] = lab2;
    const avgL = (L1 + L2) / 2;
    const C1 = Math.hypot(a1, b1);
    const C2 = Math.hypot(a2, b2);
    const avgC = (C1 + C2) / 2;
    const powC7 = Math.pow(avgC, 7);
    const G = 0.5 * (1 - Math.sqrt(powC7 / (powC7 + 6103515625)));
    const a1p = (1 + G) * a1;
    const a2p = (1 + G) * a2;
    const C1p = Math.hypot(a1p, b1);
    const C2p = Math.hypot(a2p, b2);
    const avgCp = (C1p + C2p) / 2;
    const hueDeg = (a, b) => {
      if (a === 0 && b === 0) return 0;
      const h = (Math.atan2(b, a) * 180) / Math.PI;
      return h < 0 ? h + 360 : h;
    };
    const h1p = hueDeg(a1p, b1);
    const h2p = hueDeg(a2p, b2);
    const dLp = L2 - L1;
    const dCp = C2p - C1p;
    let dhp = 0;
    if (C1p * C2p !== 0) {
      const dh = h2p - h1p;
      if (Math.abs(dh) <= 180) dhp = dh;
      else if (dh > 180) dhp = dh - 360;
      else dhp = dh + 360;
    }
    const dHp =
      2 * Math.sqrt(C1p * C2p) * Math.sin(((dhp / 2) * Math.PI) / 180);
    let avgHp = h1p + h2p;
    if (C1p * C2p !== 0) {
      if (Math.abs(h1p - h2p) <= 180) avgHp = (h1p + h2p) / 2;
      else if (h1p + h2p < 360) avgHp = (h1p + h2p + 360) / 2;
      else avgHp = (h1p + h2p - 360) / 2;
    }
    const rad = (deg) => (deg * Math.PI) / 180;
    const T =
      1 -
      0.17 * Math.cos(rad(avgHp - 30)) +
      0.24 * Math.cos(rad(2 * avgHp)) +
      0.32 * Math.cos(rad(3 * avgHp + 6)) -
      0.20 * Math.cos(rad(4 * avgHp - 63));
    const dL50 = avgL - 50;
    const SL = 1 + (0.015 * dL50 * dL50) / Math.sqrt(20 + dL50 * dL50);
    const SC = 1 + 0.045 * avgCp;
    const SH = 1 + 0.015 * avgCp * T;
    const dTheta = 30 * Math.exp(-Math.pow((avgHp - 275) / 25, 2));
    const powCp7 = Math.pow(avgCp, 7);
    const RC = 2 * Math.sqrt(powCp7 / (powCp7 + 6103515625));
    const RT = -RC * Math.sin(rad(2 * dTheta));
    return Math.sqrt(
      Math.pow(dLp / SL, 2) +
        Math.pow(dCp / SC, 2) +
        Math.pow(dHp / SH, 2) +
        RT * (dCp / SC) * (dHp / SH)
    );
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

  function isHueConcentrated(labList) {
    const hues = [];
    for (const lab of Array.isArray(labList) ? labList : []) {
      if (!Array.isArray(lab) || lab.length < 3) continue;
      if (Math.hypot(lab[1], lab[2]) >= 15) {
        const h = ((Math.atan2(lab[2], lab[1]) * 180) / Math.PI + 360) % 360;
        hues.push(h);
      }
    }
    if (hues.length < 8) return false;
    hues.sort((x, y) => x - y);
    const ext = hues.concat(hues.map((h) => h + 360));
    let j = 0;
    for (let i = 0; i < hues.length; i++) {
      while (j < ext.length && ext[j] - ext[i] <= 45) j++;
      if (j - i >= 8) return true;
    }
    return false;
  }

  function isValidPoolColor(item) {
    return Boolean(item && item.difficulty && item.difficulty !== "exclude");
  }

  function getValidColorPool(sourceColors = COLORS) {
    return (Array.isArray(sourceColors) ? sourceColors : COLORS).filter(
      isValidPoolColor
    );
  }

  function pickDifficultyTarget(
    pool,
    diff,
    recentIds,
    rng,
    excludeIds = new Set()
  ) {
    const diffItems = pool.filter(
      (c) => c.difficulty === diff && !excludeIds.has(c.id)
    );
    if (diffItems.length === 0) return null;
    const validIds = new Set(diffItems.map((c) => c.id));
    const cleanRecent = [];
    const recentSet = new Set();
    for (const raw of Array.isArray(recentIds) ? recentIds : []) {
      const cid = String(raw || "").trim();
      if (validIds.has(cid) && !recentSet.has(cid)) {
        recentSet.add(cid);
        cleanRecent.push(cid);
      }
    }
    const fresh = shuffleFisherYates(
      diffItems.filter((c) => !recentSet.has(c.id)),
      rng
    );
    if (fresh.length > 0) return fresh[0];
    const byId = new Map(diffItems.map((c) => [c.id, c]));
    const oldest = cleanRecent
      .slice()
      .reverse()
      .map((id) => byId.get(id))
      .filter(Boolean);
    return oldest[0] || diffItems[0] || null;
  }

  function pickSessionTargets(pool, recentByDiff, rng) {
    const targets = [];
    const reservedIds = new Set();
    for (const diff of ROUND_DIFFICULTIES) {
      const picked = pickDifficultyTarget(
        pool,
        diff,
        recentByDiff[diff],
        rng,
        reservedIds
      );
      if (!picked) return null;
      targets.push(picked);
      reservedIds.add(picked.id);
    }
    return targets;
  }

  function buildRoundPalette(
    target,
    pool,
    usedIds,
    rng,
    minDe00 = MIN_PALETTE_DELTA_E00,
    enforceHue = true
  ) {
    for (let attempt = 0; attempt < 60; attempt++) {
      const picked = [target];
      const candidates = shuffleFisherYates(
        pool.filter((c) => c.id !== target.id && !usedIds.has(c.id)),
        rng
      );
      for (const cand of candidates) {
        if (picked.length >= 16) break;
        const ok = picked.every((p) => ciede2000(p.lab, cand.lab) >= minDe00);
        if (ok) picked.push(cand);
      }
      if (picked.length < 16) continue;
      if (enforceHue && isHueConcentrated(picked.map((p) => p.lab))) continue;
      return shuffleFisherYates(picked, rng);
    }
    return null;
  }

  function createColorGameSession(options = {}) {
    const rng = typeof options.rng === "function" ? options.rng : Math.random;
    const pool = getValidColorPool(options.pool || COLORS);
    const recentByDiff = options.recentByDiff || {};

    for (let gameTry = 0; gameTry < 40; gameTry++) {
      const targets = pickSessionTargets(pool, recentByDiff, rng);
      if (!targets) break;

      const usedIds = new Set(targets.map((t) => t.id));
      const rounds = [];
      let failed = false;
      for (const target of targets) {
        const pal = buildRoundPalette(
          target,
          pool,
          usedIds,
          rng,
          MIN_PALETTE_DELTA_E00,
          true
        );
        if (!pal) {
          failed = true;
          break;
        }
        for (const item of pal) usedIds.add(item.id);
        rounds.push({ target, paletteItems: pal });
      }
      if (!failed) {
        return { rounds };
      }
    }

    // Fallback: relax ΔE00 slightly while keeping disjoint 80 colors and hue balance
    const targets = pickSessionTargets(pool, recentByDiff, rng) || [];
    const usedIds = new Set(targets.map((t) => t.id));
    const rounds = targets.map((target) => {
      const pal =
        buildRoundPalette(
          target,
          pool,
          usedIds,
          rng,
          FALLBACK_PALETTE_DELTA_E00,
          true
        ) || buildRoundPalette(target, pool, usedIds, rng, 0, false);
      if (pal) {
        for (const item of pal) usedIds.add(item.id);
      }
      return { target, paletteItems: pal || [target] };
    });
    return { rounds };
  }

  function generateKarutaPalette(
    targetColor,
    pool = getValidColorPool(),
    rng = Math.random
  ) {
    const used = new Set([targetColor.id]);
    return (
      buildRoundPalette(
        targetColor,
        pool,
        used,
        rng,
        MIN_PALETTE_DELTA_E00,
        true
      ) ||
      buildRoundPalette(
        targetColor,
        pool,
        used,
        rng,
        FALLBACK_PALETTE_DELTA_E00,
        true
      ) ||
      buildRoundPalette(targetColor, pool, used, rng, 0, false)
    );
  }

  window.IroGuesserColors = {
    COLORS,
    DIFFICULTY_ORDER,
    ROUND_DIFFICULTIES,
    MIN_PALETTE_DELTA_E00,
    rgbToLab,
    ciede2000,
    rgbToOklab,
    oklabDeltaE,
    isHueConcentrated,
    shuffleFisherYates,
    isValidPoolColor,
    getValidColorPool,
    createColorGameSession,
    generateKarutaPalette,
  };
})();
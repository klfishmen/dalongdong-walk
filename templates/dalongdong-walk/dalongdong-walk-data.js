// Dalongdong Stroll Route (大龍峒 1->12 逛街導覽路線)
// Female protagonist walks continuously through:
//   1. 大龍市場 -> 2. 小紅厝月經博物館 -> 3. 大龍峒保安宮 -> 4. 保安宮鄰聖苑 ->
//   5. 大龍夜市 -> 6. 萬仞宮牆 -> 7. 臺北孔廟 -> 8. 四十四坎舊街遺址 ->
//   9. 樹人書院文昌祠 -> 10. 大龍國小 -> 11. 臨濟護國禪寺 -> 12. 花博公園圓山園區

export const DURATION = 50.0;

export const COLORS = {
  // Core watercolour paper & landmark palette
  paper: '#F4EFE6',       // 米白水彩紙底圖
  stock: '#FBF8F0',       // 紙張基底纖維白
  street: '#8C8275',      // 街道折線
  roadFill: '#E9E2D5',    // 加寬路面淺砂紙色
  roadEdge: '#CFC5B4',    // 路面折線邊緣
  routeBlue: '#3A5BB8',   // Google Maps 步行藍點
  washWarm: '#EAE1D2',
  washCool: '#E2E4DC',
  ink: '#3A281A',
  cream: '#FAF3E3',
  plaster: '#EFE4D0',
  wood: '#8D5836',
  roofDark: '#7C432B',
  terracotta: '#B85D3B',
  stone: '#B7AD9C',
  stoneDark: '#8E8475',

  // Stop accents
  market: '#3E6B65',        // (1) 大龍市場青綠
  marketBeige: '#CDBBA4',   // 大龍國宅米牆
  marketTaupe: '#9B8976',   // 市場基座灰
  fruitRed: '#C84E38',
  fruitGold: '#DDA03A',
  baoan: '#D49A4A',         // (2) 保安宮金黃與琉璃
  goldLight: '#ECC468',
  jadeGreen: '#4E7C6B',
  nightDark: '#2E2623',     // (3) 大龍夜市深棕商圈柱與夜攤
  nightGlow: '#FF9E3D',     // 夜市暖橘燈箱
  nightNeon: '#D94B38',     // 夜市紅燈籠／招牌
  confucius: '#B83B2B',     // (4) 孔廟朱紅
  confuciusGold: '#DFA33A', // 大成殿黃瓦
  confuciusBlue: '#274C8B', // 藍色交趾陶額枋
  shophouse: '#C87D55',     // (8) 四十四坎舊街磚瓦
  school: '#A64B3A',        // (10) 大龍國小紅磚與跑道
  schoolStone: '#BDB8AE',   // 洗石子灰牆
  schoolDark: '#6A655D',
  redHouse: '#B4423C',      // (2) 小紅厝月經博物館紅磚
  linSheng: '#5E7C6B',      // (4) 保安宮鄰聖苑青瓦石牆
  wanren: '#C84432',        // (6) 萬仞宮牆朱紅照壁
  shuren: '#9A4E38',        // (9) 樹人書院文昌祠閩南紅瓦
  linji: '#5D4B3E',         // (11) 臨濟護國禪寺日式黑瓦檜木
  expo: '#4D8B55',          // (12) 花博公園圓山園區翠綠花海

  // Foliage & atmosphere
  foliageA: '#688454',
  foliageB: '#85985C',
  shadowLeak: '#9C6C3B',
  haze: '#ECE1CE',

  // Heroine palette (matching reference sheet: cream overshirt, olive trousers, brown tote, dark brown wavy bob)
  heroHair: '#4A3528',
  heroHairShade: '#3A291F',
  heroSkin: '#F2D2BC',
  heroSkinShade: '#E3BE9F',
  heroShirt: '#F2E8D8',
  heroShirtSide: '#E3D7C4',
  heroTee: '#FBF7F0',
  heroBelt: '#6B452C',
  heroPants: '#6E6952',
  heroPantsSide: '#5E5A46',
  heroShoe: '#F5EFE4',
  heroBag: '#7B4B2E',
  heroBagShade: '#623A22',
};

export const STREETS = {
  // 重慶北路三段 (west edge N-S)
  chongqing: {
    halfWidth: 1.9,
    ctrl: [
      [-16.5, -52],
      [-16.5, -34],
      [-16.5, -16],
      [-16.5, -11.5],
      [-16.5, -4],
      [-16.5, 1.5],
      [-16.4, 14],
      [-16.5, 34],
      [-16.5, 52],
    ],
  },
  // 哈密街 (Chongqing -> Baoan -> Dalong St -> curving NE past Dalong Elementary)
  hami: {
    halfWidth: 2.2,
    ctrl: [
      [-52, 1.7],
      [-34, 1.7],
      [-22, 1.6],
      [-16.5, 1.5],
      [-10.5, 1.5],
      [-2.5, 1.5],
      [2.6, 1.45],
      [6.8, 0.5],
      [11.2, -1.55],
      [15.6, -2.2],
      [22.0, -2.4],
      [34, -2.6],
      [56, -2.8],
    ],
  },
  // 大龍街 (N-S between Baoan & Confucius, extending south past Kulun St. to Dalong Night Market)
  dalong: {
    halfWidth: 2.0,
    ctrl: [
      [2.6, -52],
      [2.6, -34],
      [2.6, -12],
      [2.6, 1.45],
      [2.6, 6.2],
      [2.6, 11.2],
      [2.6, 15.5],
      [2.6, 26],
      [2.6, 36],
      [2.6, 52],
    ],
  },
  // 庫倫街 (crosses Dalong St. north of Dalong Night Market, south of Confucius Temple)
  kulun: {
    halfWidth: 1.35,
    ctrl: [
      [-52, 10.6],
      [-34, 10.6],
      [-16.5, 10.6],
      [2.6, 10.6],
      [13.0, 10.7],
      [24.5, 10.8],
      [36, 10.8],
      [56, 10.9],
    ],
  },
  // 玉門街 (N-S corridor past Linji Huguo Zen Temple & Taipei Expo Park Yuanshan)
  yumen: {
    halfWidth: 1.65,
    ctrl: [
      [24.5, -42],
      [24.5, -20],
      [24.5, -2.5],
      [24.5, 5.8],
      [24.5, 10.8],
      [24.5, 22],
      [24.5, 42],
    ],
  },
  secondary: [
    // 重慶北路三段335巷 / 哈密街59巷21弄
    { ctrl: [[-16.5, -9.2], [-6, -9.3], [2.6, -9.4], [18.2, -9.6], [48, -9.8]], width: 1.05 },
    // 重慶北路三段257巷 / 夜市南端巷道
    { ctrl: [[-16.5, 16.5], [-4, 16.5], [2.6, 16.5], [24, 16.6]], width: 1.05 },
    // 哈密街45巷 (east border of Dalong Elementary)
    { ctrl: [[18.0, -2.3], [18.0, -10.5], [17.9, -36]], width: 1.1 },
    // 酒泉街斜線
    { ctrl: [[12.5, 10.7], [17.5, 14.5], [28, 22.5]], width: 1.1 },
  ],
};

// Blue dotted path on ground matching 1->12 on the map
export const WALK_ROUTE_PTS = [
  [-14.2, -11.4],
  [-15.8, -11.4],
  [-15.8, -6.2],
  [-13.0, -6.2],
  [-15.8, -6.2],
  [-15.8, 1.5],
  [-10.5, 1.5],
  [-2.5, 1.45],
  [-2.5, 3.2],
  [-2.5, 1.45],
  [2.6, 1.45],
  [2.6, 6.2],
  [2.6, 10.6],
  [2.6, 14.4],
  [2.6, 10.6],
  [8.6, 10.6],
  [4.8, 6.2],
  [8.6, 6.2],
  [4.3, 2.3],
  [5.2, 1.1],
  [8.2, -1.8],
  [13.4, -1.75],
  [18.0, -2.2],
  [18.0, 10.7],
  [21.2, 10.7],
  [24.5, 10.8],
  [24.5, 5.8],
  [27.2, 5.8],
  [24.5, 5.8],
  [24.5, -2.4],
  [18.0, -2.2],
  [18.0, -9.5],
  [2.6, -9.4],
  [-11.8, -9.4],
  [-14.2, -11.4],
];

// Timed hero walking schedule [t, x, z]
// Heroine strolls smoothly from 1 to 12 with short sightseeing pauses at each stop
export const HERO_SCHEDULE = [
  { t: 0.0,  x: -14.2, z: -11.4 }, // 1. 大龍市場 start
  { t: 1.5,  x: -14.2, z: -11.4 },
  { t: 2.0,  x: -15.8, z: -11.2 }, // Turn onto Chongqing N. Rd.
  { t: 2.9,  x: -15.8, z: -6.2 },
  { t: 3.6,  x: -13.0, z: -6.2 },  // 2. 小紅厝月經博物館
  { t: 4.8,  x: -13.0, z: -6.2 },
  { t: 5.4,  x: -15.8, z: -6.2 },
  { t: 6.4,  x: -15.8, z: 1.5 },   // Reach Hami St. corner
  { t: 8.0,  x: -2.5,  z: 1.45 },  // 3. 大龍峒保安宮 front
  { t: 9.5,  x: -2.5,  z: 1.45 },
  { t: 10.2, x: -2.5,  z: 3.2 },   // 4. 保安宮鄰聖苑
  { t: 12.0, x: -2.5,  z: 3.2 },
  { t: 12.6, x: -2.5,  z: 1.45 },
  { t: 13.4, x: 2.6,   z: 1.45 },  // Turn south onto Dalong St.
  { t: 15.0, x: 2.6,   z: 14.4 },  // 5. 大龍夜市
  { t: 16.2, x: 2.6,   z: 14.4 },
  { t: 17.0, x: 2.6,   z: 10.6 },  // Turn east onto Kulun St.
  { t: 18.0, x: 8.6,   z: 10.6 },  // 6. 萬仞宮牆
  { t: 19.3, x: 8.6,   z: 10.6 },
  { t: 20.2, x: 4.9,   z: 6.2 },   // 7. 臺北孔廟 courtyard entrance
  { t: 21.8, x: 4.9,   z: 6.2 },
  { t: 22.8, x: 4.3,   z: 2.35 },  // 8. 四十四坎舊街遺址
  { t: 24.4, x: 4.3,   z: 2.35 },
  { t: 25.4, x: 8.2,   z: -1.4 },  // 9. 樹人書院文昌祠
  { t: 27.2, x: 8.2,   z: -1.4 },
  { t: 28.2, x: 13.2,  z: -1.75 }, // 10. 大龍國小
  { t: 29.8, x: 13.2,  z: -1.75 },
  { t: 30.8, x: 18.0,  z: -2.2 },  // Turn south on Hami St. Ln 45
  { t: 32.0, x: 18.0,  z: 10.7 },
  { t: 32.6, x: 21.2,  z: 10.7 },  // 11. 臨濟護國禪寺
  { t: 34.2, x: 21.2,  z: 10.7 },
  { t: 35.0, x: 24.5,  z: 10.8 },  // Turn north onto Yumen St.
  { t: 36.2, x: 27.2,  z: 5.8 },   // 12. 花博公園圓山園區／捷運圓山站
  { t: 38.0, x: 27.2,  z: 5.8 },
  { t: 38.8, x: 24.5,  z: 5.8 },   // Return loop north along Yumen St. (<= 4.8 u/s)
  { t: 40.6, x: 24.5,  z: -2.4 },
  { t: 42.1, x: 18.0,  z: -2.2 },
  { t: 43.7, x: 18.0,  z: -9.5 },  // West along northern lane back to Dalong Market
  { t: 46.8, x: 2.6,   z: -9.4 },
  { t: 49.5, x: -11.8, z: -9.4 },
  { t: 50.0, x: -14.2, z: -11.4 }, // Back at 1. 大龍市場 start
];

export const HERO_START = [HERO_SCHEDULE[0].x, HERO_SCHEDULE[0].z];

// 12 Numbered Landmark Stops
export const STOPS = [
  {
    num: 1,
    id: 'market',
    name: '大龍市場',
    subtitle: '雙塔市場大樓・青綠遮棚起點',
    pos: [-11.8, 0, -11.4],
    tStart: 0.0,
    tEnd: 2.5,
    color: COLORS.market,
    labelY: 5.1,
  },
  {
    num: 2,
    id: 'redHouse',
    name: '小紅厝月經博物館',
    subtitle: '重慶北路335巷・紅磚文化小館',
    pos: [-11.0, 0, -6.2],
    tStart: 2.6,
    tEnd: 5.6,
    color: COLORS.redHouse,
    labelY: 3.6,
  },
  {
    num: 3,
    id: 'baoanTemple',
    name: '大龍峒保安宮',
    subtitle: '三進殿宇・鐘鼓樓與剪黏屋脊',
    pos: [-2.5, 0, -2.5],
    tStart: 6.2,
    tEnd: 9.8,
    color: COLORS.baoan,
    labelY: 6.5,
  },
  {
    num: 4,
    id: 'linSheng',
    name: '保安宮鄰聖苑',
    subtitle: '哈密街南側・文化展演庭園',
    pos: [-2.5, 0, 5.2],
    tStart: 9.9,
    tEnd: 12.8,
    color: COLORS.linSheng,
    labelY: 4.0,
  },
  {
    num: 5,
    id: 'nightMarket',
    name: '大龍夜市',
    subtitle: '大龍街商圈燈箱・夜市美食攤集',
    pos: [2.6, 0, 14.5],
    tStart: 13.4,
    tEnd: 16.5,
    color: COLORS.nightNeon,
    labelY: 4.5,
  },
  {
    num: 6,
    id: 'wanrenWall',
    name: '萬仞宮牆',
    subtitle: '庫倫街南門・孔廟朱紅照壁',
    pos: [8.6, 0, 8.75],
    tStart: 17.2,
    tEnd: 19.6,
    color: COLORS.wanren,
    labelY: 3.3,
  },
  {
    num: 7,
    id: 'confuciusTemple',
    name: '臺北孔廟',
    subtitle: '大成殿黃瓦藍枋・欞星門與泮池',
    pos: [8.6, 0, 5.6],
    tStart: 19.7,
    tEnd: 22.4,
    color: COLORS.confucius,
    labelY: 5.9,
  },
  {
    num: 8,
    id: 'fortyFourKan',
    name: '四十四坎舊街遺址',
    subtitle: '哈密大龍街口・歷史碑亭與紅磚牆',
    pos: [4.8, 0, 1.9],
    tStart: 22.5,
    tEnd: 24.8,
    color: COLORS.shophouse,
    labelY: 3.7,
  },
  {
    num: 9,
    id: 'shurenAcademy',
    name: '樹人書院文昌祠',
    subtitle: '哈密街北側・飛簷紅瓦書院',
    pos: [8.2, 0, -4.4],
    tStart: 25.0,
    tEnd: 27.6,
    color: COLORS.shuren,
    labelY: 4.2,
  },
  {
    num: 10,
    id: 'dalongSchool',
    name: '大龍國小',
    subtitle: '洗石子紅磚校舍・雙色跑道',
    pos: [13.5, 0, -4.4],
    tStart: 27.7,
    tEnd: 30.2,
    color: COLORS.school,
    labelY: 5.0,
  },
  {
    num: 11,
    id: 'linjiTemple',
    name: '臨濟護國禪寺',
    subtitle: '玉門街・日式木構大雄寶殿與鐘樓',
    pos: [21.2, 0, 8.2],
    tStart: 31.2,
    tEnd: 34.4,
    color: COLORS.linji,
    labelY: 5.2,
  },
  {
    num: 12,
    id: 'expoPark',
    name: '花博公園圓山園區',
    subtitle: '捷運圓山站・橘瓦高架站體與花海',
    pos: [32.2, 0, 5.8],
    tStart: 34.5,
    tEnd: 38.0,
    color: COLORS.expo,
    labelY: 7.4,
  },
];

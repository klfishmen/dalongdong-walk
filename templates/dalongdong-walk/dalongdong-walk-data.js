// Dalongdong Stroll Route (大龍峒 1->6 逛街導覽路線)
// Female protagonist walks continuously through:
//   1. 大龍市場 -> 2. 保安宮 -> 3. 大龍夜市 -> 4. 臺北孔廟 -> 5. 四十四坎舊街遺址 -> 6. 大龍國小

export const DURATION = 24.0;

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
  shophouse: '#C87D55',     // (5) 四十四坎舊街磚瓦
  school: '#A64B3A',        // (6) 大龍國小紅磚與跑道
  schoolStone: '#BDB8AE',   // 洗石子灰牆
  schoolDark: '#6A655D',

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
      [-16.5, -34],
      [-16.5, -16],
      [-16.5, -11.5],
      [-16.5, -4],
      [-16.5, 1.5],
      [-16.4, 14],
      [-16.5, 34],
    ],
  },
  // 哈密街 (Chongqing -> Baoan -> Dalong St -> curving NE past Dalong Elementary)
  hami: {
    halfWidth: 2.2,
    ctrl: [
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
    ],
  },
  // 大龍街 (N-S between Baoan & Confucius, extending south past Kulun St. to Dalong Night Market)
  dalong: {
    halfWidth: 2.0,
    ctrl: [
      [2.6, -34],
      [2.6, -12],
      [2.6, 1.45],
      [2.6, 6.2],
      [2.6, 11.2],
      [2.6, 15.5],
      [2.6, 26],
      [2.6, 36],
    ],
  },
  // 庫倫街 (crosses Dalong St. north of Dalong Night Market, south of Confucius Temple)
  kulun: {
    halfWidth: 1.35,
    ctrl: [
      [-34, 10.6],
      [-16.5, 10.6],
      [2.6, 10.6],
      [13.0, 10.7],
      [34, 10.8],
    ],
  },
  secondary: [
    // 重慶北路三段335巷 / 哈密街59巷21弄
    { ctrl: [[-16.5, -9.2], [-6, -9.3], [2.6, -9.4], [18.2, -9.6], [34, -9.8]], width: 1.05 },
    // 重慶北路三段257巷 / 夜市南端巷道
    { ctrl: [[-16.5, 16.5], [-4, 16.5], [2.6, 16.5], [16, 16.6]], width: 1.05 },
    // 哈密街45巷 (east border of Dalong Elementary)
    { ctrl: [[18.0, -2.3], [18.0, -10.5], [17.9, -24]], width: 1.1 },
    // 酒泉街斜線
    { ctrl: [[12.5, 10.7], [17.5, 14.5], [24, 19.5]], width: 1.1 },
  ],
};

// Blue dotted path on ground matching 1->2->3->4->5->6 on the map
export const WALK_ROUTE_PTS = [
  [-14.2, -11.4],
  [-15.8, -11.4],
  [-15.8, -5.0],
  [-15.8, 1.5],
  [-10.5, 1.5],
  [-2.5, 1.45],
  [2.6, 1.45],
  [2.6, 6.2],
  [2.6, 10.6],
  [2.6, 14.4],
  [2.6, 10.6],
  [2.6, 6.2],
  [5.0, 6.2],
  [3.4, 4.0],
  [4.3, 2.3],
  [5.2, 1.1],
  [8.8, -0.5],
  [11.8, -1.55],
  [13.4, -1.75],
];

// Timed hero walking schedule [t, x, z]
// Heroine strolls smoothly from 1 to 6 with short sightseeing pauses at each stop
export const HERO_SCHEDULE = [
  { t: 0.0,  x: -14.2, z: -11.4 }, // 1. 大龍市場 start
  { t: 1.8,  x: -14.2, z: -11.4 },
  { t: 2.3,  x: -15.8, z: -11.2 }, // Turn onto Chongqing N. Rd.
  { t: 5.2,  x: -15.8, z: 1.5 },   // Reach Hami St. corner
  { t: 8.2,  x: -2.5,  z: 1.45 },  // 2. 大龍峒保安宮 front
  { t: 10.2, x: -2.5,  z: 1.45 },  // Admire Baoan Temple
  { t: 11.4, x: 2.6,   z: 1.45 },  // Turn south onto Dalong St.
  { t: 13.8, x: 2.6,   z: 13.4 },  // Enter 3. 大龍夜市
  { t: 15.0, x: 2.6,   z: 14.4 },  // Stroll night market & turn back north
  { t: 17.0, x: 2.6,   z: 6.4 },   // Back up Dalong St. to Confucius Temple west lane
  { t: 17.8, x: 4.9,   z: 6.2 },   // 4. 臺北孔廟 courtyard entrance
  { t: 18.8, x: 4.9,   z: 6.2 },
  { t: 19.6, x: 3.5,   z: 3.9 },   // Step north toward corner
  { t: 20.3, x: 4.3,   z: 2.35 },  // 5. 四十四坎舊街遺址 stele corner
  { t: 21.3, x: 4.3,   z: 2.35 },
  { t: 22.1, x: 7.4,   z: 0.2 },   // Curve NE along Hami St.
  { t: 23.6, x: 13.2,  z: -1.75 }, // Arrive 6. 大龍國小活力廣場
  { t: 24.0, x: 13.2,  z: -1.75 },
];

export const HERO_START = [HERO_SCHEDULE[0].x, HERO_SCHEDULE[0].z];

// 6 Numbered Landmark Stops
export const STOPS = [
  {
    num: 1,
    id: 'market',
    name: '大龍市場',
    subtitle: '雙塔市場大樓・青綠遮棚起點',
    pos: [-11.8, 0, -11.4],
    tStart: 0.0,
    tEnd: 3.2,
    color: COLORS.market,
    labelY: 5.1,
  },
  {
    num: 2,
    id: 'baoanTemple',
    name: '大龍峒保安宮',
    subtitle: '三進殿宇・鐘鼓樓與剪黏屋脊',
    pos: [-2.5, 0, -2.5],
    tStart: 5.5,
    tEnd: 10.6,
    color: COLORS.baoan,
    labelY: 6.5,
  },
  {
    num: 3,
    id: 'nightMarket',
    name: '大龍夜市',
    subtitle: '大龍街商圈燈箱・夜市美食攤集',
    pos: [2.6, 0, 14.5],
    tStart: 12.2,
    tEnd: 15.6,
    color: COLORS.nightNeon,
    labelY: 4.5,
  },
  {
    num: 4,
    id: 'confuciusTemple',
    name: '臺北孔廟',
    subtitle: '大成殿黃瓦藍枋・萬仞宮牆與泮池',
    pos: [8.6, 0, 6.2],
    tStart: 16.4,
    tEnd: 19.2,
    color: COLORS.confucius,
    labelY: 5.9,
  },
  {
    num: 5,
    id: 'fortyFourKan',
    name: '四十四坎舊街遺址',
    subtitle: '哈密大龍街口・歷史碑亭與紅磚牆',
    pos: [4.8, 0, 1.9],
    tStart: 19.3,
    tEnd: 21.5,
    color: COLORS.shophouse,
    labelY: 3.7,
  },
  {
    num: 6,
    id: 'dalongSchool',
    name: '大龍國小',
    subtitle: '洗石子紅磚校舍・雙色跑道終點',
    pos: [13.5, 0, -4.4],
    tStart: 21.6,
    tEnd: 24.0,
    color: COLORS.school,
    labelY: 5.0,
  },
];

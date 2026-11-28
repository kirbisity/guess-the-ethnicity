// Names for the "Hi, I'm …" tag, per group and gender: [English, Chinese]. Given names only.
// The first name in each list is the default; each game picks one of the three at random.
// Middle ground: names people really use in each place, but not the very top names and
// not names tied to one famous person.
window.NAMES = {
  'british':             { m: [['Callum', '卡勒姆'], ['Rory', '罗里'], ['Edward', '爱德华']],              w: [['Harriet', '哈丽雅特'], ['Eleanor', '埃莉诺'], ['Lucy', '露西']] },
  'dutch':               { m: [['Bram', '布拉姆'], ['Ruben', '鲁本'], ['Jesse', '杰西']],                  w: [['Lotte', '洛特'], ['Anouk', '阿努克'], ['Isa', '伊莎']] },
  'finnish':             { m: [['Eetu', '埃图'], ['Joonas', '约纳斯'], ['Mikko', '米科']],                 w: [['Aino', '艾诺'], ['Emilia', '埃米莉亚'], ['Sanni', '桑妮']] },
  'french':              { m: [['Antoine', '安托万'], ['Mathis', '马蒂斯'], ['Hugo', '雨果']],              w: [['Juliette', '朱丽叶'], ['Manon', '玛农'], ['Inès', '伊内丝']] },
  'german':              { m: [['Tobias', '托比亚斯'], ['Moritz', '莫里茨'], ['Felix', '费利克斯']],        w: [['Clara', '克拉拉'], ['Lena', '莱娜'], ['Marie', '玛丽']] },
  'irish':               { m: [['Ciarán', '基兰'], ['Darragh', '达拉'], ['Conor', '康纳']],               w: [['Aoife', '伊法'], ['Róisín', '罗欣'], ['Ciara', '基娅拉']] },
  'russian':             { m: [['Mikhail', '米哈伊尔'], ['Artyom', '阿尔乔姆'], ['Kirill', '基里尔']],     w: [['Polina', '波琳娜'], ['Daria', '达莉亚'], ['Ksenia', '克谢尼娅']] },
  'spanish':             { m: [['Álvaro', '阿尔瓦罗'], ['Pablo', '巴勃罗'], ['Mario', '马里奥']],         w: [['Lucía', '露西娅'], ['Paula', '葆拉'], ['Marta', '玛尔塔']] },
  'swedish':             { m: [['Axel', '阿克塞尔'], ['Oskar', '奥斯卡'], ['Viktor', '维克托']],          w: [['Ebba', '埃芭'], ['Maja', '玛雅'], ['Linnea', '林内娅']] },
  'swiss':               { m: [['Fabian', '法比安'], ['Luca', '卢卡'], ['Nico', '尼科']],                  w: [['Laura', '劳拉'], ['Lea', '莉亚'], ['Nina', '妮娜']] },
  'graeco-roman':        { m: [['Lucius', '卢修斯'], ['Felix', '费利克斯'], ['Nikias', '尼基阿斯']],       w: [['Livia', '莉薇娅'], ['Julia', '尤利娅'], ['Helena', '海伦娜']] },
  'afghan':              { m: [['Farhad', '法尔哈德'], ['Omid', '奥米德'], ['Jawed', '贾韦德']],          w: [['Mariam', '玛丽亚姆'], ['Laila', '莱拉'], ['Parwana', '帕尔瓦娜']] },
  'iranian':             { m: [['Arash', '阿拉什'], ['Kian', '基安'], ['Babak', '巴巴克']],               w: [['Shirin', '希琳'], ['Negar', '内加尔'], ['Parisa', '帕丽萨']] },
  'uzbek':               { m: [['Sardor', '萨尔多尔'], ['Jasur', '贾苏尔'], ['Bekzod', '别克佐德']],       w: [['Malika', '玛丽卡'], ['Madina', '玛迪娜'], ['Dilnoza', '迪尔诺扎']] },
  'chinese':             { m: [['Haoran', '浩然'], ['Bowen', '博文'], ['Yuhang', '宇航']],                 w: [['Siqi', '思琪'], ['Yutong', '雨桐'], ['Xinyi', '欣怡']] },
  'japanese':            { m: [['Yūma', '悠真'], ['Sōta', '飒太'], ['Takuma', '拓真']],                    w: [['Ayaka', '彩花'], ['Misaki', '美咲'], ['Haruka', '遥']] },
  'korean':              { m: [['Ji-hoon', '志勋'], ['Hyun-woo', '贤宇'], ['Seung-min', '承民']],          w: [['Seo-yeon', '瑞妍'], ['Su-bin', '秀彬'], ['Min-seo', '敏书']] },
  'mongolian':           { m: [['Bat-Erdene', '巴特额尔登'], ['Ganbold', '甘宝勒德'], ['Temuulen', '特木伦']], w: [['Oyuun', '奥云'], ['Saraa', '萨拉'], ['Nomin', '诺敏']] },
  'jurchen':             { m: [['Sali', '撒离'], ['Pulu', '蒲鲁'], ['Ali', '阿里']],                       w: [['Alan', '阿兰'], ['Wuya', '乌雅'], ['Lanzhu', '兰珠']] },
  'filipino':            { m: [['Paolo', '保罗'], ['Rafael', '拉斐尔'], ['Miguel', '米格尔']],             w: [['Angelica', '安杰莉卡'], ['Patricia', '帕特里夏'], ['Bea', '比娅']] },
  'thai':                { m: [['Anan', '阿南'], ['Thanakorn', '塔纳功'], ['Krit', '吉特']],               w: [['Malee', '玛丽'], ['Kanokwan', '卡诺宛'], ['Ploy', '珀伊']] },
  'black-south-african': { m: [['Thabo', '塔博'], ['Bongani', '邦加尼'], ['Sipho', '西波']],               w: [['Nomsa', '诺姆萨'], ['Zanele', '扎内勒'], ['Lerato', '莱拉托']] },
  'ethiopian':           { m: [['Dawit', '达维特'], ['Yonas', '约纳斯'], ['Tesfaye', '特斯法耶']],         w: [['Hiwot', '希沃特'], ['Selam', '塞拉姆'], ['Meron', '梅隆']] },
  'west-african':        { m: [['Kwame', '夸梅'], ['Chinedu', '奇内杜'], ['Babatunde', '巴巴通德']],       w: [['Ama', '阿玛'], ['Ngozi', '恩戈齐'], ['Aminata', '阿米娜塔']] },
  'african-american':    { m: [['Darnell', '达内尔'], ['Marcus', '马库斯'], ['Andre', '安德烈']],          w: [['Imani', '伊玛尼'], ['Jasmine', '贾斯敏'], ['Monique', '莫妮克']] },
  'mexican':             { m: [['Emiliano', '埃米利亚诺'], ['Diego', '迭戈'], ['Santiago', '圣地亚哥']],   w: [['Ximena', '希梅娜'], ['Itzel', '伊采尔'], ['Valeria', '瓦莱里娅']] },
  'puerto-rican':        { m: [['José', '何塞'], ['Yadiel', '亚迪尔'], ['Carlos', '卡洛斯']],             w: [['Marisol', '玛丽索尔'], ['Yaritza', '亚丽莎'], ['Isabel', '伊莎贝尔']] },
  'white-american':      { m: [['Tyler', '泰勒'], ['Colton', '科尔顿'], ['Garrett', '加勒特']],            w: [['Madison', '麦迪逊'], ['Savannah', '萨凡娜'], ['Ashley', '阿什莉']] },
  'pre-colonial-andean': { m: [['Inti', '因蒂'], ['Waman', '瓦曼'], ['Kusi', '库西']],                     w: [['Killa', '基拉'], ['Sisa', '茜萨'], ['Suyana', '苏亚娜']] },
};

// Family names: [English, Chinese]. A list is shared by men and women; {m, w} where the
// form changes with gender (Russian, Uzbek). Groups without family names (Graeco-Roman,
// Mongolian) are left out and show the given name alone.
window.SURNAMES = {
  'british': [['Hughes', '休斯'], ['Fletcher', '弗莱彻'], ['Bennett', '贝内特']],
  'dutch': [['Visser', '菲瑟'], ['Bakker', '巴克尔'], ['Mulder', '米尔德']],
  'finnish': [['Laine', '莱内'], ['Heikkinen', '海基宁'], ['Koskinen', '科斯基宁']],
  'french': [['Moreau', '莫罗'], ['Lefèvre', '勒费弗尔'], ['Girard', '吉拉尔']],
  'german': [['Becker', '贝克尔'], ['Hoffmann', '霍夫曼'], ['Krüger', '克吕格']],
  'irish': [['Byrne', '伯恩'], ['Walsh', '沃尔什'], ['Doyle', '多伊尔']],
  'russian': { m: [['Sokolov', '索科洛夫'], ['Morozov', '莫罗佐夫'], ['Volkov', '沃尔科夫']], w: [['Sokolova', '索科洛娃'], ['Morozova', '莫罗佐娃'], ['Volkova', '沃尔科娃']] },
  'spanish': [['Navarro', '纳瓦罗'], ['Romero', '罗梅罗'], ['Ortega', '奥尔特加']],
  'swedish': [['Lindqvist', '林德奎斯特'], ['Berg', '贝里'], ['Holm', '霍尔姆']],
  'swiss': [['Meier', '迈尔'], ['Keller', '凯勒'], ['Brunner', '布伦纳']],
  'afghan': [['Rahimi', '拉希米'], ['Hakimi', '哈基米'], ['Sultani', '苏尔塔尼']],
  'iranian': [['Karimi', '卡里米'], ['Moradi', '莫拉迪'], ['Jafari', '贾法里']],
  'uzbek': { m: [['Rakhimov', '拉希莫夫'], ['Tursunov', '图尔苏诺夫'], ['Yusupov', '尤苏波夫']], w: [['Rakhimova', '拉希莫娃'], ['Tursunova', '图尔苏诺娃'], ['Yusupova', '尤苏波娃']] },
  'chinese': [['Lin', '林'], ['He', '何'], ['Xu', '许']],
  'japanese': [['Mori', '森'], ['Ono', '小野'], ['Fujii', '藤井']],
  'korean': [['Yoon', '尹'], ['Han', '韩'], ['Lim', '林']],
  'jurchen': [['Pucha', '蒲察'], ['Tudan', '徒单'], ['Wulinda', '乌林答']],
  'filipino': [['Mendoza', '门多萨'], ['Bautista', '包蒂斯塔'], ['Castillo', '卡斯蒂略']],
  'thai': [['Srisuk', '斯里苏'], ['Chaiyaporn', '猜亚蓬'], ['Wongsawat', '翁萨瓦']],
  'black-south-african': [['Dlamini', '德拉米尼'], ['Mokoena', '莫科纳'], ['Nkosi', '恩科西']],
  'ethiopian': [['Tadesse', '塔德塞'], ['Alemu', '阿莱穆'], ['Girma', '吉尔玛']],
  'west-african': [['Mensah', '门萨'], ['Okafor', '奥卡福'], ['Diallo', '迪亚洛']],
  'african-american': [['Robinson', '罗宾逊'], ['Coleman', '科尔曼'], ['Jenkins', '詹金斯']],
  'mexican': [['Hernández', '埃尔南德斯'], ['Ramírez', '拉米雷斯'], ['Morales', '莫拉莱斯']],
  'puerto-rican': [['Rivera', '里韦拉'], ['Colón', '科隆'], ['Torres', '托雷斯']],
  'white-american': [['Miller', '米勒'], ['Parker', '帕克'], ['Sullivan', '沙利文']],
  'pre-colonial-andean': [['Mamani', '马马尼'], ['Quispe', '基斯佩'], ['Condori', '孔多里']],
};

// Family name first for these, in both languages (Lin Haoran / 林浩然).
const FAMILY_FIRST = new Set(['chinese', 'japanese', 'korean', 'jurchen']);
// Full names longer than this show the given name alone.
const MAX_LEN = { en: 16, zh: 8 };

// Returns [English, Chinese] display names for one person.
window.pickName = function (set, sex) {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const first = pick(NAMES[set][sex]);
  const L = SURNAMES[set], last = L && pick(Array.isArray(L) ? L : L[sex]);
  if (!last) return first;
  const east = FAMILY_FIRST.has(set);
  const en = east ? `${last[0]} ${first[0]}` : `${first[0]} ${last[0]}`;
  const zh = east ? last[1] + first[1] : `${first[1]}·${last[1]}`;
  return [en.length <= MAX_LEN.en ? en : first[0], zh.length <= MAX_LEN.zh ? zh : first[1]];
};

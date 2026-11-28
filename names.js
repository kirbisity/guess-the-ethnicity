// Names for the "Hi, I'm …" tag, per group and gender: [English, Chinese].
// The first name in each list is the default; each game picks one of the three at random.
// Picked to be real, fitting names that are a little uncommon, and to avoid famous people.
// Chinese, Japanese, Korean and Jurchen entries are full names (family name first).
// Jurchen women: clan name plus a Chinese-style given name, as Jurchen elites often used.
window.NAMES = {
  'british':             { m: [['Alistair', '阿利斯泰尔'], ['Barnaby', '巴纳比'], ['Rupert', '鲁珀特']],          w: [['Imogen', '伊莫金'], ['Rosalind', '罗莎琳德'], ['Philippa', '菲莉帕']] },
  'dutch':               { m: [['Maarten', '马尔滕'], ['Joris', '约里斯'], ['Thijmen', '泰门']],                  w: [['Femke', '芬克'], ['Marloes', '马卢斯'], ['Liselotte', '莉泽洛特']] },
  'finnish':             { m: [['Severi', '塞韦里'], ['Tuomas', '图奥马斯'], ['Aleksi', '阿莱克西']],              w: [['Iiris', '伊莉丝'], ['Kerttu', '凯尔图'], ['Ilona', '伊洛娜']] },
  'french':              { m: [['Aurélien', '奥雷利安'], ['Gaspard', '加斯帕尔'], ['Baptiste', '巴蒂斯特']],      w: [['Apolline', '阿波利娜'], ['Margaux', '玛戈'], ['Clémence', '克莱芒丝']] },
  'german':              { m: [['Konstantin', '康斯坦丁'], ['Frederik', '弗雷德里克'], ['Matthias', '马蒂亚斯']], w: [['Friederike', '弗里德里克'], ['Annika', '安妮卡'], ['Johanna', '约翰娜']] },
  'irish':               { m: [['Cathal', '卡哈尔'], ['Ruairí', '鲁埃里'], ['Tadhg', '泰格']],                    w: [['Clodagh', '克洛达'], ['Gráinne', '格兰妮'], ['Orlaith', '奥拉']] },
  'russian':             { m: [['Vsevolod', '弗谢沃洛德'], ['Yaroslav', '雅罗斯拉夫'], ['Timofey', '季莫费']],    w: [['Varvara', '瓦尔瓦拉'], ['Yevgenia', '叶夫根尼娅'], ['Milana', '米拉娜']] },
  'spanish':             { m: [['Gonzalo', '贡萨洛'], ['Íñigo', '伊尼戈'], ['Rodrigo', '罗德里戈']],              w: [['Almudena', '阿尔穆德纳'], ['Candela', '坎德拉'], ['Itziar', '伊齐亚尔']] },
  'swedish':             { m: [['Hampus', '汉普斯'], ['Ludvig', '路德维格'], ['Gustaf', '古斯塔夫']],              w: [['Sigrid', '西格丽德'], ['Linnéa', '林内娅'], ['Tilda', '蒂尔达']] },
  'swiss':               { m: [['Severin', '塞弗林'], ['Gian-Luca', '吉安卢卡'], ['Reto', '雷托']],                w: [['Seraina', '塞拉伊娜'], ['Flurina', '弗卢丽娜'], ['Ladina', '拉迪娜']] },
  'graeco-roman':        { m: [['Quintus', '昆图斯'], ['Aulus', '奥卢斯'], ['Demetrios', '德米特里奥斯']],        w: [['Aurelia', '奥蕾莉娅'], ['Eudoxia', '欧多西娅'], ['Valeria', '瓦莱里娅']] },
  'afghan':              { m: [['Shirzad', '希尔扎德'], ['Habibullah', '哈比布拉'], ['Samiullah', '萨米乌拉']],   w: [['Palwasha', '帕尔瓦莎'], ['Freshta', '弗蕾什塔'], ['Mursal', '穆尔萨尔']] },
  'iranian':             { m: [['Siavash', '夏沃什'], ['Bardia', '巴尔迪亚'], ['Farzin', '法尔津']],              w: [['Golnaz', '戈尔纳兹'], ['Setareh', '塞塔雷'], ['Shabnam', '莎布纳姆']] },
  'uzbek':               { m: [['Jasurbek', '贾苏尔别克'], ['Otabek', '奥塔别克'], ['Shohruh', '肖赫鲁赫']],      w: [['Gulnoza', '古尔诺扎'], ['Mohinur', '莫希努尔'], ['Zarina', '扎丽娜']] },
  'chinese':             { m: [['Shen Zhiyuan', '沈知远'], ['Gu Yanchuan', '顾言川'], ['Xu Muyang', '许沐阳']],   w: [['Su Nianhe', '苏念禾'], ['Jiang Yining', '江以宁'], ['Wen Shuyao', '温书瑶']] },
  'japanese':            { m: [['Hayase Sōma', '早濑苍真'], ['Yuzuki Minato', '柚木凑'], ['Akizuki Sakuya', '秋月朔也']], w: [['Minase Chiharu', '水濑千晴'], ['Shinomiya Tsumugi', '篠宫紬'], ['Tōdō Mio', '藤堂澪']] },
  'korean':              { m: [['Kwon Do-ha', '权道夏'], ['Namgung Yul', '南宫律'], ['Shin Jae-won', '慎在原']], w: [['Yoon Seo-ha', '尹书夏'], ['Chu Da-eun', '秋多恩'], ['Ha Yun-seo', '河允书']] },
  'mongolian':           { m: [['Tömörbaatar', '图木尔巴特尔'], ['Enkhtaivan', '恩赫泰万'], ['Sükhbat', '苏赫巴特']], w: [['Solongo', '索伦高'], ['Ariunaa', '阿日温娜'], ['Nomin', '诺敏']] },
  'jurchen':             { m: [['Jiagu Sali', '夹谷撒离'], ['Pucha Ali', '蒲察阿里'], ['Heshilie Husha', '纥石烈胡沙']], w: [['Tudan Lan', '徒单兰'], ['Pucha Yue', '蒲察月'], ['Wulinda Yun', '乌林答芸']] },
  'filipino':            { m: [['Danilo', '达尼洛'], ['Rogelio', '罗赫略'], ['Bienvenido', '比恩韦尼多']],        w: [['Ligaya', '莉加亚'], ['Maricel', '玛丽塞尔'], ['Rosalinda', '罗莎琳达']] },
  'thai':                { m: [['Thanakorn', '塔纳功'], ['Phuwadol', '普瓦东'], ['Kittipong', '吉迪蓬']],          w: [['Kanokwan', '卡诺宛'], ['Rattana', '拉达娜'], ['Chanthira', '赞缇拉']] },
  'black-south-african': { m: [['Siyabonga', '西亚邦加'], ['Bongani', '邦加尼'], ['Mthunzi', '姆通齐']],          w: [['Nokuthula', '诺库图拉'], ['Zanele', '扎内勒'], ['Lindiwe', '琳迪薇']] },
  'ethiopian':           { m: [['Mulugeta', '穆卢盖塔'], ['Tesfaye', '特斯法耶'], ['Getachew', '格塔丘']],        w: [['Mekdes', '梅克黛斯'], ['Tigist', '提吉斯特'], ['Bethlehem', '贝特莱赫姆']] },
  'west-african':        { m: [['Oluwaseun', '奥卢瓦塞温'], ['Babatunde', '巴巴通德'], ['Ebenezer', '埃比尼泽']], w: [['Adaeze', '阿黛泽'], ['Akosua', '阿科苏阿'], ['Aminata', '阿米娜塔']] },
  'african-american':    { m: [['Darnell', '达内尔'], ['Desmond', '德斯蒙德'], ['Terrence', '特伦斯']],          w: [['Monique', '莫妮克'], ['Tanisha', '塔妮莎'], ['Simone', '西蒙娜']] },
  'mexican':             { m: [['Emiliano', '埃米利亚诺'], ['Joaquín', '华金'], ['Santiago', '圣地亚哥']],        w: [['Xóchitl', '索奇特尔'], ['Itzel', '伊采尔'], ['Montserrat', '蒙特塞拉特']] },
  'puerto-rican':        { m: [['Yadiel', '亚迪尔'], ['Edgardo', '埃德加多'], ['Wilfredo', '威尔弗雷多']],        w: [['Coralys', '科拉莉丝'], ['Yaritza', '亚丽莎'], ['Nilsa', '尼尔莎']] },
  'white-american':      { m: [['Brantley', '布兰特利'], ['Colton', '科尔顿'], ['Garrett', '加勒特']],            w: [['McKenna', '麦肯娜'], ['Savannah', '萨凡娜'], ['Brooklyn', '布鲁克林']] },
  'pre-colonial-andean': { m: [['Atoq', '阿托克'], ['Waman', '瓦曼'], ['Sayri', '赛里']],                         w: [['Killari', '基拉里'], ['Chaska', '查斯卡'], ['Suyana', '苏亚娜']] },
};

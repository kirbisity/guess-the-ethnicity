// English / Chinese strings. Labels are keyed by their English name.
window.I18N = {
  en: {
    title: 'Global Face Blindness <em>Screening</em>', titlePlain: 'Global Face Blindness Screening', toggle: '中文',
    tagline: 'Do all humans look the same to you? Science will now decide.',
    intro: 'Twelve patients. Each one shows you their front and their side. Pick their ethnicity from four suspiciously similar options. At the end you get an official diagnosis and a chart of where your face blindness lives.',
    rounds: 'patients', perBingo: 'per bingo', perStreak: 'per streak step', play: 'Begin screening', disclaimer: "Every face here is AI-generated; none are real people. The images are a model's stylised take on each label, and a face can't tell you anyone's real ethnicity. Not an actual medical test.",
    round: 'Patient', score: 'Score', who: "Who's this?", front: 'Front', side: 'Side',
    next: 'Next', results: 'See results', hello: n => `Hi, I'm <b>${n}</b>`, itWas: l => `It was ${l}`, inARow: n => `${n} in a row`,
    points: 'points', rate: 'bingo rate', streak: 'best streak', report: 'Screening report', diagnosis: 'Diagnosis',
    verdictEven: (h, t) => `${h} of ${t} bingos, evenly spread.`,
    verdict: (h, t, b, w) => `${h} of ${t} bingos. Best at ${b}, weakest at ${w}.`,
    share: 'Share my diagnosis', save: 'Save as image', card: 'Brag card',
    missed: 'The ones you missed', youSaid: l => `You said <s>${l}</s>`, itWasB: l => `It was <b>${l}</b>`,
    copied: 'Link copied. Paste it anywhere.', saved: 'Image saved.',
    shareText: (s, h, t, rank) => `Official result from the Global Face Blindness Screening: "${rank}". ${h}/${t} correct, ${s} points.`,
    kicker: 'Global Face Blindness Screening', bingos: (h, t) => `${h}/${t} bingos`, streakChip: n => `${n} streak`,
    strongest: r => `Least face-blind in: ${r}`, screenshot: 'Screenshot this report to show it off', tryIt: 'Get screened too',
    cardHook: 'Do all humans look the same to you?', cardBlurb: 'Twelve patients. Front and side. Four lookalike options.',
    fine: 'All faces are AI-generated, not real people.',
    ranks: { oracle: 'Walking Face ID', sharp: 'No Face Blindness Detected', scout: 'Mild Face Blindness', tourist: 'Moderate Face Blindness', fresh: 'Severe Face Blindness' },
    momo: { hi: "Hi, I'm Dr. Momo. Let's check those eyes.", right: ['Correct!', 'Nailed it!', 'Wow, sharp!', 'Textbook!'], wrong: ['Oh no…', 'So close…', 'Hmm, not quite.', 'Happens to the best.'], good: 'Healthy eyes. I am so proud.', mid: 'Mild case. Eye drops twice a day.', bad: 'Get well soon. Try squinting.' },
    regions: { 'europe': 'Europe', 'middle-east-central-asia': 'Middle East & Central Asia', 'east-asia': 'East Asia', 'southeast-asia': 'Southeast Asia', 'africa': 'Africa', 'americas': 'Americas' },
    regionsShort: { 'europe': 'Europe', 'middle-east-central-asia': 'Mid East &\nC. Asia', 'east-asia': 'East Asia', 'southeast-asia': 'SE Asia', 'africa': 'Africa', 'americas': 'Americas' },
    label: l => l,
  },
  zh: {
    title: '国际<em>脸盲症</em><wbr>自测中心', titlePlain: '国际脸盲症自测中心', toggle: 'EN',
    tagline: '看谁都长一个样？用科学来鉴定一下。',
    intro: '共 12 位受检者，每位都会给你看正脸和侧脸。从四个长得很像的选项里选出 TA 的族裔。检测结束后会出具正式诊断，以及一张"脸盲分布"雷达图。',
    rounds: '位受检者', perBingo: '每次猜中', perStreak: '每连中一次', play: '开始检测', disclaimer: '所有面孔均由 AI 生成，并非真人。图片只是模型对每个标签的风格化想象，仅凭长相无法判断任何人真实的族裔。本测试不具有任何医学效力。',
    round: '受检者', score: '得分', who: 'TA 是哪里人？', front: '正脸', side: '侧脸',
    next: '下一题', results: '查看结果', hello: n => `你好，我是<b>${n}</b>`, itWas: l => `答案是 ${l}`, inARow: n => `连中 ${n} 次`,
    points: '分', rate: '猜中率', streak: '最长连中', report: '检测报告', diagnosis: '诊断结果',
    verdictEven: (h, t) => `${t} 题猜中 ${h} 题，各地区很均衡。`,
    verdict: (h, t, b, w) => `${t} 题猜中 ${h} 题。最擅长${b}，最弱${w}。`,
    share: '分享诊断结果', save: '保存为图片', card: '炫耀卡片',
    missed: '猜错的这些', youSaid: l => `你选了 <s>${l}</s>`, itWasB: l => `答案是 <b>${l}</b>`,
    copied: '链接已复制，可以粘贴分享。', saved: '图片已保存。',
    shareText: (s, h, t, rank) => `国际脸盲症自测中心给我的诊断是「${rank}」：${t} 题猜中 ${h} 题，${s} 分。`,
    kicker: '国际脸盲症自测中心', bingos: (h, t) => `猜中 ${h}/${t}`, streakChip: n => `连中 ${n}`,
    strongest: r => `最不脸盲：${r}`, screenshot: '截图这份报告去炫耀吧', tryIt: '我也去测测',
    cardHook: '看谁都长一个样？', cardBlurb: '12 位受检者，正脸加侧脸，四个相近选项。',
    fine: '所有面孔均由 AI 生成，并非真人。',
    ranks: { oracle: '行走的人脸识别', sharp: '未检出脸盲', scout: '轻度脸盲', tourist: '中度脸盲', fresh: '重度脸盲' },
    momo: { hi: '我是莫莫医生，来查查你的眼睛吧。', right: ['答对啦！', '太准了！', '火眼金睛！', '教科书级别！'], wrong: ['呜……', '差一点点……', '嗯，不太对哦。', '没关系，下一个！'], good: '眼睛很健康，为你骄傲！', mid: '轻症，每天滴两次眼药水。', bad: '祝早日康复，多眯眼看看。' },
    regions: { 'europe': '欧洲', 'middle-east-central-asia': '中东和中亚', 'east-asia': '东亚', 'southeast-asia': '东南亚', 'africa': '非洲', 'americas': '美洲' },
    regionsShort: { 'europe': '欧洲', 'middle-east-central-asia': '中东/中亚', 'east-asia': '东亚', 'southeast-asia': '东南亚', 'africa': '非洲', 'americas': '美洲' },
    label: l => ZH_LABELS[l] || l,
  },
};

const ZH_LABELS = {
  // groups in the picture set
  'British': '英国人', 'Dutch': '荷兰人', 'Finnish': '芬兰人', 'French': '法国人', 'German': '德国人', 'Irish': '爱尔兰人',
  'Russian': '俄罗斯人', 'Spanish': '西班牙人', 'Swedish': '瑞典人', 'Swiss': '瑞士人', 'Afghan': '阿富汗人', 'Iranian': '伊朗人',
  'Uzbek': '乌兹别克人', 'Chinese': '中国人', 'Japanese': '日本人', 'Korean': '韩国人', 'Mongolian': '蒙古人', 'Filipino': '菲律宾人',
  'Thai': '泰国人', 'Black South African': '南非黑人', 'Ethiopian': '埃塞俄比亚人', 'West African': '西非人',
  'African American': '非裔美国人', 'Mexican': '墨西哥人', 'Puerto Rican': '波多黎各人', 'White American': '美国白人',
  'Graeco-Roman': '希腊罗马人', 'Jurchen': '女真人', 'Andean': '安第斯人',
  // lookalike options
  'Danish': '丹麦人', 'Norwegian': '挪威人', 'Belgian': '比利时人', 'Estonian': '爱沙尼亚人', 'Latvian': '拉脱维亚人',
  'Italian': '意大利人', 'Portuguese': '葡萄牙人', 'Austrian': '奥地利人', 'Czech': '捷克人', 'Polish': '波兰人',
  'Scottish': '苏格兰人', 'Welsh': '威尔士人', 'Icelandic': '冰岛人', 'Breton': '布列塔尼人', 'Ukrainian': '乌克兰人',
  'Belarusian': '白俄罗斯人', 'Lithuanian': '立陶宛人', 'Greek': '希腊人', 'Maltese': '马耳他人', 'Argentinian': '阿根廷人',
  'Slovenian': '斯洛文尼亚人', 'Phoenician': '腓尼基人', 'Etruscan': '伊特鲁里亚人', 'Thracian': '色雷斯人',
  'Carthaginian': '迦太基人', 'Minoan': '米诺斯人', 'Pakistani': '巴基斯坦人', 'Tajik': '塔吉克人', 'Punjabi': '旁遮普人',
  'Kashmiri': '克什米尔人', 'Indian': '印度人', 'Kurdish': '库尔德人', 'Azerbaijani': '阿塞拜疆人', 'Armenian': '亚美尼亚人',
  'Iraqi': '伊拉克人', 'Turkish': '土耳其人', 'Kazakh': '哈萨克人', 'Kyrgyz': '吉尔吉斯人', 'Turkmen': '土库曼人',
  'Uyghur': '维吾尔人', 'Vietnamese': '越南人', 'Buryat': '布里亚特人', 'Manchu': '满族人', 'Tibetan': '藏族人',
  'Yakut': '雅库特人', 'Tuvan': '图瓦人', 'Khitan': '契丹人', 'Xianbei': '鲜卑人', 'Tangut': '党项人', 'Göktürk': '突厥人',
  'Rouran': '柔然人', 'Indonesian': '印尼人', 'Malay': '马来人', 'Javanese': '爪哇人', 'Bruneian': '文莱人',
  'Lao': '老挝人', 'Khmer': '高棉人', 'Burmese': '缅甸人', 'Zimbabwean': '津巴布韦人', 'Mozambican': '莫桑比克人',
  'Motswana': '博茨瓦纳人', 'Zambian': '赞比亚人', 'Malawian': '马拉维人', 'Eritrean': '厄立特里亚人', 'Somali': '索马里人',
  'Sudanese': '苏丹人', 'Djiboutian': '吉布提人', 'Kenyan': '肯尼亚人', 'Cameroonian': '喀麦隆人', 'Congolese': '刚果人',
  'Gabonese': '加蓬人', 'Angolan': '安哥拉人', 'Ugandan': '乌干达人', 'Jamaican': '牙买加人', 'Haitian': '海地人',
  'Afro-Brazilian': '非裔巴西人', 'Barbadian': '巴巴多斯人', 'Black British': '英国黑人', 'Trinidadian': '特立尼达人',
  'Guatemalan': '危地马拉人', 'Salvadoran': '萨尔瓦多人', 'Honduran': '洪都拉斯人', 'Ecuadorian': '厄瓜多尔人',
  'Colombian': '哥伦比亚人', 'Dominican': '多米尼加人', 'Cuban': '古巴人', 'Venezuelan': '委内瑞拉人', 'Panamanian': '巴拿马人',
  'Canadian': '加拿大人', 'Australian': '澳大利亚人', 'Maya': '玛雅人', 'Mapuche': '马普切人', 'Navajo': '纳瓦霍人',
  'Aztec': '阿兹特克人', 'Guaraní': '瓜拉尼人',
};

window.LANG = {
  get() {
    const q = new URLSearchParams(location.search).get('l');
    if (q === 'zh' || q === 'en') return q;
    try { const s = localStorage.getItem('gte-lang'); if (s) return s; } catch (e) {}
    return (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
  },
  set(l) { try { localStorage.setItem('gte-lang', l); } catch (e) {} },
};

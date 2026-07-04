// 全ての2文字・3文字・4文字の元号リスト
const eras = [
    "令和", "平成", "昭和", "大正", "明治", "慶応", "元禄", "天正", "足利", "貞観",
    "延喜", "天慶", "寛和", "長徳", "寛弘", "天喜", "治承", "養和", "寿永", "文治",
    "建久", "正治", "建仁", "元久", "建永", "承元", "建保", "承久", "貞応", "元仁",
    "嘉禄", "安貞", "寛喜", "貞永", "天福", "文暦", "嘉禎", "暦仁", "延応", "仁治",
    "寛元", "宝治", "建長", "康元", "正嘉", "正元", "文応", "弘長", "文永", "建治",
    "弘安", "正応", "永仁", "正安", "乾元", "嘉元", "徳治", "延慶", "応長", "正和",
    "文保", "元応", "元亨", "正中", "嘉暦", "元徳", "元弘", "建武", "延元", "興国",
    "正平", "建徳", "文中", "天授", "康暦", "弘和", "元中", "応安", "永和", "康暦",
    "永徳", "至徳", "嘉慶", "康応", "明徳", "応永", "正長", "永享", "嘉吉", "文安",
    "宝徳", "享徳", "康正", "長禄", "寛正", "文正", "応仁", "文明", "長享", "延徳",
    "明応", "文亀", "永正", "大永", "享禄", "天文", "弘治", "永禄", "元亀", "文禄",
    "慶長", "元和", "寛永", "正保", "慶安", "承応", "明暦", "万治", "寛文", "延宝",
    "天和", "貞享", "元禄", "宝永", "正徳", "享保", "元文", "寛保", "延享", "寛延",
    "宝暦", "明和", "安永", "天明", "寛政", "享和", "文化", "文政", "天保", "弘化",
    "嘉永", "安政", "万延", "文久", "元治", "慶応",
    "文字", "大宝", "慶雲", "和銅", "霊亀", "養老", "神亀", "天平",
    "天平感宝", "天平勝宝", "天平宝字", "天平神護", "天平景雲"
];

let characterPool = [];
let charColorMap = {};
const COLOR_TYPES = ["shu", "ao", "sui", "ki"]; // 4色のみ

/**
 * 元号リストから全漢字を抽出し、4つの色に均等に割り振る。
 */
function initCharacterPool() {
    let allChars = new Set();
    
    eras.forEach(era => {
        for (let char of era) {
            allChars.add(char);
        }
    });

    let normalCharsArray = Array.from(allChars);
    characterPool = [];
    charColorMap = {};

    normalCharsArray.forEach((char, index) => {
        let color = COLOR_TYPES[index % COLOR_TYPES.length];
        charColorMap[char] = color;
        characterPool.push(char);
    });
}

function getRandomChar() {
    if (characterPool.length === 0) return "和";
    const idx = Math.floor(Math.random() * characterPool.length);
    return characterPool[idx];
}

function getPuyoColorClass(char) {
    return charColorMap[char] || "shu";
}

function checkImmediateMatch(c1, c2) {
    const combined = c1 + c2;
    if (charColorMap[c1] !== charColorMap[c2]) {
        return false;
    }
    return eras.includes(combined);
}
/**
 * フィールド内を走査し、縦または横に完成している元号を検出する
 * すべてのマスの「色（属性）」が同一である場合のみ消去可能（天平系もいずれかの色に統一でOK）
 * @param {Array} field - 12x8の2次元配列
 * @param {number} maxRow - 12
 * @param {number} maxCol - 8
 * @param {number} chainCount - 現在の連鎖数
 * @returns {Object} 判定結果
 */
function checkEraMatches(field, maxRow, maxCol, chainCount) {
    let matchedCoordinates = [];
    let matchedEras = [];
    let totalScore = 0;

    function addCoordinates(coords) {
        coords.forEach(c => {
            if (!matchedCoordinates.some(existing => existing.r === c.r && existing.c === c.c)) {
                matchedCoordinates.push(c);
            }
        });
    }

    function reverseString(str) {
        return str.split("").reverse().join("");
    }

    function getColorPoint(color) {
        return COLOR_POINT_MAP[color] || 0;
    }

    function calculateMatchScore(coords) {
        if (!coords || coords.length < 2) return 0;

        let score = 0;
        for (let i = 0; i < coords.length - 1; i++) {
            const left = field[coords[i].r][coords[i].c];
            const right = field[coords[i + 1].r][coords[i + 1].c];
            if (!left || !right) continue;
            score += getColorPoint(left.color) + getColorPoint(right.color);
        }
        return score;
    }

    // 1. 横方向の判定
    for (let r = 0; r < maxRow; r++) {
        for (let c = 0; c < maxCol; c++) {
            if (!field[r][c]) continue;

            eras.forEach(era => {
                let len = era.length;
                if (c + len <= maxCol) {
                    let segment = "";
                    let currentCoords = [];
                    for (let i = 0; i < len; i++) {
                        segment += field[r][c + i] ? field[r][c + i].char : "";
                        currentCoords.push({ r: r, c: c + i });
                    }

                    if (segment === era) {
                        addCoordinates(currentCoords);
                        matchedEras.push(era);
                        totalScore += calculateMatchScore(currentCoords) * chainCount;
                    }
                    
                    if (reverseString(segment) === era) {
                        addCoordinates(currentCoords);
                        matchedEras.push(era);
                        totalScore += calculateMatchScore(currentCoords) * chainCount;
                    }
                }
            });
        }
    }

    // 2. 縦方向の判定
    for (let c = 0; c < maxCol; c++) {
        for (let r = 0; r < maxRow; r++) {
            if (!field[r][c]) continue;

            eras.forEach(era => {
                let len = era.length;
                if (r + len <= maxRow) {
                    let segment = "";
                    let currentCoords = [];
                    for (let i = 0; i < len; i++) {
                        segment += field[r + i][c] ? field[r + i][c].char : "";
                        currentCoords.push({ r: r + i, c: c });
                    }

                    if (segment === era) {
                        addCoordinates(currentCoords);
                        matchedEras.push(era);
                        totalScore += calculateMatchScore(currentCoords) * chainCount;
                    }

                    if (reverseString(segment) === era) {
                        addCoordinates(currentCoords);
                        matchedEras.push(era);
                        totalScore += calculateMatchScore(currentCoords) * chainCount;
                    }
                }
            });
        }
    }

    return {
        matchedCoordinates: matchedCoordinates,
        matchedEras: matchedEras,
        totalScore: totalScore
    };
}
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

    function isSameColor(coords) {
        if (coords.length === 0) return false;
        let firstCoord = coords[0];
        let firstColor = field[firstCoord.r][firstCoord.c].color;
        
        for (let i = 1; i < coords.length; i++) {
            let c = coords[i];
            if (field[c.r][c.c].color !== firstColor) {
                return false;
            }
        }
        return true;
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

                    if (segment === era && isSameColor(currentCoords)) {
                        addCoordinates(currentCoords);
                        matchedEras.push(era);
                        if (era.startsWith("天平") && era.includes("宝") || era.startsWith("天宝")) {
                            totalScore += 30 * chainCount;
                        } else {
                            totalScore += 10 * chainCount;
                        }
                    }
                    
                    if (reverseString(segment) === era && isSameColor(currentCoords)) {
                        addCoordinates(currentCoords);
                        matchedEras.push(era);
                        if (era.startsWith("天平") && era.includes("宝") || era.startsWith("天宝")) {
                            totalScore += 30 * chainCount;
                        } else {
                            totalScore += 10 * chainCount;
                        }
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

                    if (segment === era && isSameColor(currentCoords)) {
                        addCoordinates(currentCoords);
                        matchedEras.push(era);
                        if (era.startsWith("天平") && era.includes("宝") || era.startsWith("天宝")) {
                            totalScore += 30 * chainCount;
                        } else {
                            totalScore += 10 * chainCount;
                        }
                    }

                    if (reverseString(segment) === era && isSameColor(currentCoords)) {
                        addCoordinates(currentCoords);
                        matchedEras.push(era);
                        if (era.startsWith("天平") && era.includes("宝") || era.startsWith("天宝")) {
                            totalScore += 30 * chainCount;
                        } else {
                            totalScore += 10 * chainCount;
                        }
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
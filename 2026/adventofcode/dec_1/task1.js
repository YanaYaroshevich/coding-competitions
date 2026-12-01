const fs = require('fs');

const allNums = fs.readFileSync('input.txt', 'utf8').split('\n').map(Number);

const maxKeys = new Set();
const map = new Map();

let minMax = Infinity;
let minMaxKey;

const recomputeMin = () => {
    minMax = Infinity;
    minMaxKey = undefined;
    for (const key of maxKeys) {
        if (map.get(key) < minMax) {
            minMax = map.get(key);
            minMaxKey = key;
        }
    }
};

allNums.forEach(num => {
    const count = (map.get(num) ?? 0) + 1;
    map.set(num, count);

    if (maxKeys.has(num)) {
        recomputeMin();
    } else if (maxKeys.size < 3) {
        maxKeys.add(num);
        recomputeMin();
    } else if (count > minMax) {
        maxKeys.delete(minMaxKey);
        maxKeys.add(num);
        recomputeMin();
    }
});

console.log(maxKeys.keys().reduce((a, b) => a * b, 1));
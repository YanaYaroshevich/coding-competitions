const fs = require('fs');

const allNums = fs.readFileSync('input.txt', 'utf8').split('\n').map(Number);

const minKeys = new Set();
const map = new Map();

let maxMin = -Infinity;
let maxMinKey;

const recomputeMax = () => {
    maxMin = -Infinity;
    maxMinKey = undefined;

    for (const key of minKeys) {
        if (map.get(key) > maxMin) {
            maxMin = map.get(key);
            maxMinKey = key;
        }
    }
};

allNums.forEach(num => {
    const count = (map.get(num) ?? 0) + 1;
    map.set(num, count);
});

for (const [num, count] of map) {
    if (minKeys.size < 3) {
        minKeys.add(num);
        recomputeMax();
    } else if (count < maxMin) {
        minKeys.delete(maxMinKey);
        minKeys.add(num);
        recomputeMax();
    }
}

console.log(minKeys.keys().reduce((a, b) => a * b, 1));
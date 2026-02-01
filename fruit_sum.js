const n = parseInt(readline());
const values = { logia: 100, paramecia: 75, zoan: 25 };
let sum = 0;

for (let i = 0; i < n; i++) {
    sum += values[readline().trim()];
}

console.log(sum + " beli");

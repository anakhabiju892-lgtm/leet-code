/**
 * @param {number} n
 * @return {number}
 */
var reverseBits = function(n) {
    let result = 0;

    for (let i = 0; i < 32; i++) {
        result = (result * 2) + (n % 2);
        n = Math.floor(n / 2);
    }

    return result;
};

console.log(reverseBits(43261596));
console.log(reverseBits(2147483644));
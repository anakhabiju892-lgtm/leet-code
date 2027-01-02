/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let digits = [];

    for (let i = 0; i < s.length; i++) {
        if (s[i] >= '0' && s[i] <= '9') {
            if (!digits.includes(Number(s[i]))) {
                digits.push(Number(s[i]));
            }
        }
    }

    digits.sort((a, b) => b - a);

    if (digits.length < 2) {
        return -1;
    }

    return digits[1];
};
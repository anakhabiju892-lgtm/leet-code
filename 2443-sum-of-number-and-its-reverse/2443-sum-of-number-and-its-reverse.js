/**
 * @param {number} num
 * @return {boolean}
 */
var sumOfNumberAndReverse = function(num) {
    for (let i = 0; i <= num; i++) {
        let reverse = Number(String(i).split('').reverse().join(''));

        if (i + reverse === num) {
            return true;
        }
    }

    return false;
};
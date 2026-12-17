/**
 * @param {number[]} nums
 * @return {number[]}
 */
var separateDigits = function(nums) {
    let answer = [];

    for (let i = 0; i < nums.length; i++) {
        let digits = nums[i].toString().split("");

        for (let j = 0; j < digits.length; j++) {
            answer.push(+digits[j]);
        }
    }

    return answer;
};
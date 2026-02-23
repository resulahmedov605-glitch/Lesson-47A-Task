// Task 1 (problem 169. Majority Element):

// Given an array nums of size n, return the majority element.

// The majority element is the element that appears more than ⌊n / 2⌋ times. You may assume that the majority element always exists in the array.



// Example 1:

// Input: nums = [3,2,3]
// Output: 3
// Example 2:

// Input: nums = [2,2,1,1,1,2,2]
// Output: 2

var majorityElement = function (nums) {
    let limit = Math.floor(nums.length / 2)

    for (let i = 0; i < nums.length; i++) {
        let count = 0

        for (let j = 0; j < nums.length; j++) {
            if (nums[i] === nums[j]) {
                count++
            }
        }

        if (count > limit) {
            return nums[i]
        }
    }
};

// Task 2 (problem 217. Contains Duplicate):

// Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.



// Example 1:

// Input: nums = [1,2,3,1]

// Output: true

// Explanation:

// The element 1 occurs at the indices 0 and 3.

// Example 2:

// Input: nums = [1,2,3,4]

// Output: false

// Explanation:

// All elements are distinct.

// Example 3:

// Input: nums = [1,1,1,3,3,4,3,2,4,2]

// Output: true

var containsDuplicate = function (nums) {
    let seen = {}

    for (let i = 0; i < nums.length; i++) {
        if (seen[nums[i]]) {
            return true
        }
    
        seen[nums[i]] = true
    }

    return false
    
    // nums.sort((a, b) => a - b)

    // for (let i = 0; i < nums.length - 1; i++)
    // {
    //     if (nums[i] === nums[i + 1]) 
    //     {
    //         return true
    //     }
    // }
    // return false
};
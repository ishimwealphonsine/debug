function cleanDatabase(recordIds) {
// Requirement: Remove all odd numbers from the array
for (let i = 0; i < recordIds.length; i++) {
if (recordIds[i] % 2 !== 0) {
recordIds.splice(i, 1);
}
}
return recordIds;
}

// Test Case
const data = [1, 3, 4, 6, 7, 9, 10];
const cleaned = cleanDatabase(data);

console.log("Final Array:", cleaned);
// EXPECTED: [4, 6, 10]
// ACTUAL: [3, 4, 6, 9, 10]




// Looping backward to avoid skipping elements after splicing
function cleanDatabase1(recordIds) {
// Requirement: Remove all odd numbers from the array
for (let i = recordIds.length - 1; i >= 0; i--) {
if (recordIds[i] % 2 !== 0) {
recordIds.splice(i, 1);
}
}


return recordIds;
}

// Test Case
const data1 = [1, 3, 4, 6, 7, 9, 10];
const cleaned1 = cleanDatabase1(data1);

console.log("Final Array:", cleaned1);
// EXPECTED: [4, 6, 10]
// ACTUAL: [3, 4, 6, 9, 10]



function cleanDatabase2(recordIds) {
  // Requirement: Remove all odd numbers from the array
  return recordIds.filter(id => id % 2 === 0);
}



// Test Case
const data2 = [1, 3, 4, 6, 7, 9, 10];
const cleaned2 = cleanDatabase2(data2);

console.log("Final Array:", cleaned2);
// EXPECTED: [4, 6, 10]
// ACTUAL: [3, 4, 6, 9, 10]

// Observation:
// at index 0 is where it first skipped
// 

// "Why"
// index i increases by 1 after splicing, but the next element shifts left, causing it to skip checking the new element at index i. Looping backward or using filter avoids this issue.
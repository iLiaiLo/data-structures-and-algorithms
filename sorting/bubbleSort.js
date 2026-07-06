const data = [29, 21, 45, 65, 111, 90, 3, 1, 6];

function bubbleSort(arr) {
  let swapped;
  for (let i = 0; i < arr.length; i++) {
    swapped = false;
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}

console.log(bubbleSort(data));

//time complexity O(n^2) space O(1)

//bubble sort stands on element swapping
// we need nested loop in order to swap smaller and bigger elements
// to move bigger element at the end of the array
//samller elements will remain at the beggining of array

//for example [4,3,2,1]

//i=0
//1  [3,4,2,1] (3 and 4 swapped)
//2  [3,2,4,1] (2 and 4 swapped)
//3  [3,2,1,4] (1 and 4 swapped)
//i=1
//4  [2,3,1,4] (2 and 3 swapped)
//5  [2,1,3,4] (3 and 1 swapped)
//i=2
//6  [1,2,3,4] (2 and 1 swapped)
//i=3
//swapped is false and therefer loop is terminated

//advantage of bubble sort:

//it is highly efficient for nearly sorted data
//in which case it gives time complexity O(n)

//it requires constant space to be executed

//it is stable sorting algorithm
//if two elements are equal they will retain their place in array;

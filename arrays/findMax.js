const arr = [1, 2, 122, 3, 10, 114, 15, 225];

function secondMax(arr) {
  let firstMax = arr[0];
  let secondMax = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > firstMax) {
      secondMax = firstMax;
      firstMax = arr[i];
    } else if (arr[i] > secondMax && arr[i] != firstMax) {
      secondMax = arr[i];
    }
  }
  return secondMax;
}

function thirdMax(arr) {
  let firstMax = arr[0];
  let secondMax = arr[0];
  let thirdMax = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > firstMax) {
      thirdMax = secondMax;
      secondMax = firstMax;
      firstMax = arr[i];
    } else if (arr[i] > secondMax && arr[i] != firstMax) {
      thirdMax = secondMax;
      secondMax = arr[i];
    } else if (
      arr[i] > thirdMax &&
      arr[i] !== secondMax &&
      arr[i] != firstMax
    ) {
      thirdMax = arr[i];
    }
  }
  return thirdMax;
}

function findNthMax(arr, n) {
  if (n >= arr.length + 1 || n < 1) {
    throw new Error("index is out of bound");
  }
  const copyArray = Array.from(arr); //since we want to preserve original array
  //but if we dont want to preserve we can sort directly
  //arr.sort((a,b)=>b-a);
  //return arr[n-1];
  copyArray.sort((a, b) => b - a);
  return copyArray[n - 1];
}
console.log(secondMax(arr));
console.log(thirdMax(arr));
console.log(findNthMax(arr, 4));

//firstMax: time O(n) space O(1)
//secondMax: time o(n) space O(1)
//findNthMax: if we create copy array time (n*log(n)) space O(n);
//if we dont create copy array time(n*log(n)) space O(1);

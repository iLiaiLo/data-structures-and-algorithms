function powerSet(arr) {
  const n = arr.length;
  const result = [];

  for (let i = 0; i < 1 << n; i++) {
    let subset = [];
    for (let j = 0; j < n; j++) {
      if (i & (1 << j)) {
        subset.push(arr[j]);
      }
    }
    result.push(subset);
  }

  return result;
}
console.log(powerSet([1, 2, 3]));

//time O(n*2^n) space O(1)

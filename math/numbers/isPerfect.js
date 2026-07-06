function isPerfect(num) {
  if (num <= 1) return false;
  let sum = 1;
  for (let i = 2; i * i < num; i++) {
    if (num % i == 0) {
      sum += i + num / i;
    }
  }
  return sum === num;
}

console.log(isPerfect(64));

//time O(sqrt(num)) space O(1)

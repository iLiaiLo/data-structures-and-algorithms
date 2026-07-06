function findGCD(a, b) {
  while (b != 0) {
    let tmp = b;
    b = a % b;
    a = tmp;
  }

  return a;
}

//time O(log(N)) space O(1)
console.log(findGCD(16, 12));

function findLCM(a, b) {
  return (a * b) / findGCD(a, b);
}

console.log(findLCM(12, 16));

//time O(log(N)) space O(1)

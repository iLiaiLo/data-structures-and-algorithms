function primeFactorization(num) {
  const primeFactors = [];
  let n = num; // Copy num so we can modify it permanently

  while (n % 2 === 0) {
    primeFactors.push(2);
    n /= 2;
  }

  for (let i = 3; i * i <= n; i += 2) {
    while (n % i === 0) {
      primeFactors.push(i);
      n /= i;
    }
  }

  if (n > 2) {
    primeFactors.push(n);
  }

  console.log(primeFactors);
}
primeFactorization(28);

//time O(sqrt(n)) since inner while loop execution does not exceed sqrt(n)
//therefore time will be O(sqrt(n)) +O(log(n))=O(sqrt(n)) since sqrt(n) grows faster than log(n)
//  space O(log(n))

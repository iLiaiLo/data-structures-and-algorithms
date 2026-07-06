function sieve(num) {
  const isPrime = new Uint8Array(num + 1).fill(1);
  isPrime[0] = isPrime[1] = 0;

  for (let p = 2; p * p <= num; p++) {
    if (isPrime[p]) {
      for (let i = p * p; i <= num; i += p) {
        isPrime[i] = 0;
      }
    }
  }

  const result = [];
  for (let i = 2; i <= num; i++) {
    if (isPrime[i]) result.push(i);
  }

  return result;
}

//time O(n*log(log(n))) space O(1)

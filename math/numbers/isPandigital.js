// A pandigital number contains all digits (0-9) at least once.

function isPandigital(num) {
  const isBigint = typeof num === "bigint" || num > Number.MAX_SAFE_INTEGER;

  let n = typeof num === "bigint" ? num : isBigint ? BigInt(num) : num;

  const s = new Set();

  if (isBigint) {
    while (n > 0n) {
      let rem = n % 10n;
      s.add(rem);
      n = (n - rem) / 10n;
    }

    for (let i = 0; i < 10; i++) {
      if (!s.has(BigInt(i))) return false;
    }
  } else {
    while (n > 0) {
      let rem = n % 10;
      s.add(rem);
      n = (n - rem) / 10;
    }

    for (let i = 0; i < 10; i++) {
      if (!s.has(i)) return false;
    }
  }

  return true;
}
console.log(isPandigital(98140723568910)); //true
//time O(logN)
//space O(1)

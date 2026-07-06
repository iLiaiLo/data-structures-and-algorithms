function exponentiation(base, pow) {
  let result = 1;
  while (pow > 0) {
    if (pow % 2 == 1) {
      result *= base;
    }
    base *= base;
    pow = Math.floor(pow / 2);
  }

  return result;
}

console.log(exponentiation(-2, 5));

//suppose base is integer and pow is non negative integer
//time O(log(n)) space O(1)
//unlike traditional Math.pow(x,y) or x**y this way is faster for large integers
//but for real numbers it fails

//in general in order to exponentiate any number Math.pow is best choice
//this is universal method for finding powers of any real number

//for bit numbers this algoritm is more efficient than Math.pow
//here n denotes to bigint type in javascript
function bigExponentiation(base, pow) {
  let result = 1n;
  base = BigInt(base);
  pow = BigInt(pow);

  while (pow > 0n) {
    if (pow % 2n === 1n) {
      result *= base;
    }
    base *= base;
    pow = pow / 2n;
  }
  return result;
}

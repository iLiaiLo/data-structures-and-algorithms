function isPrime(n) {
  if (n <= 1) return false;
  let half = Math.floor(n / 2);
  for (let i = 2; i < half; i++) {
    if (n % i == 0) return false;
  }
  return true;
}

//time O(N) space O(1)

//this solution is more rebust, requires less time

// function isPrime(n) {
//   if (n <= 1) return false;
//   if (n <= 3) return true;
//   if (n % 2 == 0 || n % 3 == 0) return false;
//   for (let i = 5; i * i <= n; i += 6) {
//     if (n % i == 0 || n % (i + 2) == 0) {
//       return false;
//     }
//   }
//   return true;
// }

//in first condition we chech if number is one or less than one which means that
//number is neither prime or composite meaning that number is not prime

//since we already checked first condition
//in second condition we check if number is 2 or 3 which means that number is prime

//in third condition we check if number is divisible by 2 or 3
//which means that this number is composite

//next comes loop.

//assumption
//if number is not divisible 2 or 3 and it is greater than 3 and it is a prime then this number
// CAN BE represented as p=6k+5 or p+2=6k+5+2 (congruent to 6k+1)

//in for loop we actually check if this representation is true
//so if one of them divides original number 6*i+5 || 6*i+7=6*i+1
//  this means that number ia odd composite

//if loop ends without finding i which divides number on current step of iteration
// this means that number is prime

// 1. Handle small cases and eliminate multiples of 2 and 3.
// 2. Any remaining prime must be of the form 6k ± 1.
// 3. Test all potential factors (i and i+2) starting from 5.
// 4. We increment by 6 to stay on the 6k ± 1 "tracks,"
//    skipping numbers divisible by 2 or 3.
// 5. If no factor divides n up to sqrt(n), n must be prime.

//time O(sqrt(N)) space O(1)

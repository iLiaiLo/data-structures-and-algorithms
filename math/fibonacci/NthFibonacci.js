// function fib(n) {
//   if (n == 0) return 0;
//   if (n == 1) return 1;
//   return fib(n - 2) + fib(n - 1);
// }

//time O(2^n) space O(1)

//--------------------------------------------

// function fib(n) {
//   const memo = {};
//   if (n == 0) return 0;
//   if (n == 1) return 1;
//   memo[n] = fib(n - 1) + fib(n - 2);

//   return memo[n];
// }

//time O(n) space O(n)

// --------------------------------------------

// function fib(n) {
//   if (n <= 0) return "invalid input. n should be positive number";
//   let prev_prev = 0;
//   let prev = 1;
//   let i = 0;
//   while (i < n) {
//     let curr = prev + prev_prev;
//     prev_prev = prev;
//     prev = curr;
//     i++;
//   }
//   return prev_prev;
// }

//time O(n) space O(1)
// ---------------------------------------------
// function fib(n) {
//   const PHI = (1 + Math.sqrt(5)) / 2;
//   const PSI = (1 - Math.sqrt(5)) / 2;
//   return Math.round((PHI ** n - PSI ** n) / Math.sqrt(5));
// }

//time O(1) space O(1) (for small N)
//  but taking square root and exponentiation is expensive operation for large numbers
//  This method becomes inaccurate for n > 70 due to the limits of JavaScript's floating-point precision.
//  It calculates an approximation,not the exact integer

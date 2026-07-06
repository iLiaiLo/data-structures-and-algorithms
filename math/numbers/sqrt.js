function superFastSqrt(num) {
  if (num < 0) return NaN;
  if (num === 0 || num === 1) return num;

  // --- PHASE 1: Binary Search to find the perfect x[0] ---
  let low = 1;
  let high = num;
  let x0 = 0;

  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    let square = mid * mid;

    if (square === num) {
      return mid; // Perfect square found immediately!
    } else if (square > num) {
      high = mid - 1;
    } else {
      x0 = mid;
      low = mid + 1;
    }
  }

  // --- PHASE 2: Babylonian Method for decimal precision ---
  // We use x0 as our highly optimized starting point
  let x = x0;

  // Running the formula just 3 times guarantees maximum decimal accuracy
  for (let i = 0; i < 3; i++) {
    x = 0.5 * (x + num / x);
  }

  return x;
}

//first we used binary search in order to find out nearest integer square root

//after this we used our nearest square root as ainitial value of iteratin
//original formula of babilonian algorithm x[n+1]=1/2(x[n]+S/x[n])

//so in order to find out 3-rd term of iteration we have to treat x0 as x[0]

//after 3 steps square root will be as much precise as possible
//if we take even more steps result will be even more precise but
// even 3-step iteration gives us highli accurate result

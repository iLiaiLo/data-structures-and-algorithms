function reverseNum(num) {
  let k = num >= 0 ? 1 : -1;
  let absNum = k * num;
  let revNum = 0;
  while (absNum > 0) {
    let rem = absNum % 10;
    revNum = revNum * 10 + rem;
    absNum = (absNum - rem) / 10;
  }
  return k * revNum;
}

console.log(reverseNum(4384));

///time O(log10(n)) space O(1)
//log10(n) becuse number of digits in number is proportional to log10(n)

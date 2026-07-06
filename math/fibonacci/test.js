// const arr = ["    apple", "banAna", "cherry"];

// const newArr = arr.map((str) => str.replace(str[0], str[0].toUpperCase()));

// console.log(newArr);

const startsWithCapitalizeLetter = (str) => /^\p{Lu}/u.test(str);

// str.charCodeAt(0) > 64 && str.charCodeAt(0) < 91;
// console.log(startsWithCapitalizeLetter("Sorloth"));

console.log(startsWithCapitalizeLetter());

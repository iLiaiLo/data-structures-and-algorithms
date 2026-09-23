import { Stack } from "./stack.js";

function validParenthesis(str) {
  const stack = new Stack();
  for (let ch of str) {
    if (ch === "(" || ch === "{" || ch === "[") {
      stack.push(ch);
    } else if (ch === ")" || ch === "}" || ch === "]") {
      if (stack.size() === 0) return false;
      const peek = stack.peek();
      if (
        (ch === ")" && peek !== "(") ||
        (ch === "}" && peek !== "{") ||
        (ch === "]" && peek !== "[")
      ) {
        return false;
      }
      stack.pop();
    }
  }
  return stack.isEmpty();
}

console.log(validParenthesis("[(){}])"));

export class Stack {
  #stack = [];

  push(element) {
    this.#stack.push(element);
  }

  pop() {
    if (this.isEmpty()) {
      return "Underflow: Stack is empty!";
    }
    return this.#stack.pop();
  }
  peek() {
    if (this.isEmpty()) {
      return undefined;
    }
    return this.#stack[this.#stack.length - 1];
  }
  size() {
    return this.#stack.length;
  }
  isEmpty() {
    return this.#stack.length === 0;
  }
  clear() {
    this.#stack = [];
  }
  // log() {
  //   console.log(this.#stack);
  // }
}

// const stack = new Stack();

// for (let i = 1; i <= 10; i++) {
//   stack.push(i);
// }

// stack.pop();

// console.log(stack.peek());
// console.log(stack.isEmpty());
// console.log(stack.size());

// stack.log();

// stack.clear();

// stack.log();

class Queue {
  #queue = [];

  enque(element) {
    this.#queue.push(element);
  }

  deque() {
    if (this.isEmpty()) {
      return undefined;
    }
    return this.#queue.shift();
  }

  peek() {
    if (this.isEmpty()) {
      return undefined;
    }
    return this.#queue[0];
  }
  isEmpty() {
    return this.#queue.length === 0;
  }
  size() {
    return this.#queue.length;
  }
  clear() {
    this.#queue = [];
  }
  log() {
    console.log(this.#queue);
  }
}

const queue = new Queue();

for (let i = 1; i <= 10; i++) {
  queue.enque(i);
}

queue.deque();

console.log(queue.peek());

console.log(queue.isEmpty());
console.log(queue.size());

queue.log();

queue.clear();
queue.log();

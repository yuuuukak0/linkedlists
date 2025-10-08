// index.js
function Node(value = null, nextNode = null) {
  return { value, nextNode };
}

function LinkedList() {
  let head = null;

  function append(value) {
    const newNode = Node(value);

    if (!head) {
      head = newNode;
      return;
    }

    let current = head;
    while (current.nextNode) {
      current = current.nextNode;
    }
    current.nextNode = newNode;
  }

  function prepend(value) {
    const newNode = Node(value, head);
    head = newNode;
  }

  function toString() { // renamed from printList()
    let current = head;
    let result = '';
    while (current) {
      result += `(${current.value}) -> `;
      current = current.nextNode;
    }
    result += 'null';
    return result; // return string instead of console.log
  }

  return { append, prepend, toString };
}


const list = LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());

// To also show it on the page:
document.body.innerHTML = `<pre>${list.toString()}</pre>`;

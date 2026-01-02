let stack = [];
const maxSize = 5;

function push() {
  let val = document.getElementById("value").value;
  if (stack.length >= maxSize) {
    alert("Stack Overflow");
    return;
  }
  if (val === "") return;

  stack.push(val);
  render();
}

function pop() {
  if (stack.length === 0) {
    alert("Stack Underflow");
    return;
  }
  stack.pop();
  render();
}

function render() {
  let container = document.getElementById("stack");
  container.innerHTML = "";

  stack.forEach(item => {
    let div = document.createElement("div");
    div.className = "stack-item";
    div.innerText = item;
    container.appendChild(div);
  });
}

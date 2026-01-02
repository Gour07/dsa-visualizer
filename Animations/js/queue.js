let queue = [];
const maxSize = 6;

function enqueue() {
    let val = document.getElementById("value").value;
    if (queue.length >= maxSize) {
        setStatus("Queue Overflow");
        return;
    }
    if (val === "") return;

    queue.push(val);
    setStatus("Element enqueued");
    render();
}

function dequeue() {
    if (queue.length === 0) {
        setStatus("Queue Underflow");
        return;
    }
    queue.shift();
    setStatus("Element dequeued");
    render();
}

function render() {
    let container = document.getElementById("queue");
    container.innerHTML = "";

    queue.forEach(item => {
        let div = document.createElement("div");
        div.className = "queue-item";
        div.innerText = item;
        container.appendChild(div);
    });
}

function setStatus(msg) {
    document.getElementById("status").innerText = msg;
}

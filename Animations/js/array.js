let arr = [];
const maxSize = 7;

function insert() {
    let val = document.getElementById("value").value;

    if (arr.length >= maxSize) {
        setStatus("Array Overflow");
        return;
    }

    if (val === "") return;

    arr.push(val);
    setStatus("Element inserted");
    render();
}

function remove() {
    if (arr.length === 0) {
        setStatus("Array Underflow");
        return;
    }

    arr.pop();
    setStatus("Last element deleted");
    render();
}

function render() {
    let container = document.getElementById("array");
    container.innerHTML = "";

    arr.forEach((item, index) => {
        let box = document.createElement("div");
        box.className = "array-item";
        box.innerHTML = `
            <div class="value">${item}</div>
            <div class="index">${index}</div>
        `;
        container.appendChild(box);
    });
}

function setStatus(msg) {
    document.getElementById("status").innerText = msg;
}

/* CODE TAB FUNCTION (REUSED) */
function showCode(lang) {
    let blocks = document.querySelectorAll(".code-block");
    let buttons = document.querySelectorAll(".tab-btn");

    blocks.forEach(b => b.classList.remove("active"));
    buttons.forEach(b => b.classList.remove("active"));

    document.getElementById(lang).classList.add("active");
    event.target.classList.add("active");
}

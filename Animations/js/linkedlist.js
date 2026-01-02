let list = [];

function insert() {
    let val = document.getElementById("value").value;
    if (val === "") return;

    list.push(val);
    setStatus("Node inserted");
    render();
}

function remove() {
    if (list.length === 0) {
        setStatus("List is empty");
        return;
    }

    list.pop();
    setStatus("Last node deleted");
    render();
}

function render() {
    let container = document.getElementById("list");
    container.innerHTML = "";

    list.forEach((item, index) => {
        // Node
        let node = document.createElement("div");
        node.className = "node";
        node.innerText = item;

        container.appendChild(node);

        // Arrow
        if (index < list.length - 1) {
            let arrow = document.createElement("div");
            arrow.className = "arrow";
            arrow.innerHTML = "→";
            container.appendChild(arrow);
        }
    });
}

function setStatus(msg) {
    document.getElementById("status").innerText = msg;
}

/* CODE TAB FUNCTION */
function showCode(lang) {
    let blocks = document.querySelectorAll(".code-block");
    let buttons = document.querySelectorAll(".tab-btn");

    blocks.forEach(b => b.classList.remove("active"));
    buttons.forEach(b => b.classList.remove("active"));

    document.getElementById(lang).classList.add("active");
    event.target.classList.add("active");
}

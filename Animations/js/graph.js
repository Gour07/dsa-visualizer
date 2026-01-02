/* GRAPH DATA */
const graph = {
    A: ["B", "C"],
    B: ["D"],
    C: ["E"],
    D: [],
    E: []
};

/* RENDER ADJ LIST */
function renderAdjList() {
    const container = document.getElementById("adjList");
    container.innerHTML = "";

    for (let v in graph) {
        let row = document.createElement("div");
        row.className = "adj-row";

        let vertex = document.createElement("div");
        vertex.className = "vertex";
        vertex.innerText = v;
        row.appendChild(vertex);

        graph[v].forEach(n => {
            let arrow = document.createElement("div");
            arrow.className = "arrow";
            arrow.innerText = "→";
            row.appendChild(arrow);

            let node = document.createElement("div");
            node.className = "node";
            node.innerText = n;
            row.appendChild(node);
        });

        container.appendChild(row);
    }
}

renderAdjList();

/* BFS */
function startBFS() {
    document.getElementById("dsTitle").innerText = "Queue (BFS)";
    let queue = ["A"];
    let visited = new Set();
    let order = [];

    visualize(queue);

    let interval = setInterval(() => {
        if (queue.length === 0) {
            clearInterval(interval);
            show("BFS", order);
            return;
        }

        let node = queue.shift();
        if (!visited.has(node)) {
            visited.add(node);
            order.push(node);

            graph[node].forEach(n => {
                if (!visited.has(n)) queue.push(n);
            });
        }
        visualize(queue);
    }, 1000);
}

/* DFS */
function startDFS() {
    document.getElementById("dsTitle").innerText = "Stack (DFS)";
    let stack = ["A"];
    let visited = new Set();
    let order = [];

    visualize(stack);

    let interval = setInterval(() => {
        if (stack.length === 0) {
            clearInterval(interval);
            show("DFS", order);
            return;
        }

        let node = stack.pop();
        if (!visited.has(node)) {
            visited.add(node);
            order.push(node);

            [...graph[node]].reverse().forEach(n => {
                if (!visited.has(n)) stack.push(n);
            });
        }
        visualize(stack);
    }, 1000);
}

/* VISUALIZE QUEUE / STACK */
function visualize(arr) {
    let view = document.getElementById("dsView");
    view.innerHTML = "";
    arr.forEach(x => {
        let div = document.createElement("div");
        div.className = "ds-item";
        div.innerText = x;
        view.appendChild(div);
    });
}

/* OUTPUT */
function show(type, order) {
    document.getElementById("output").innerText =
        type + " Traversal Order: " + order.join(" → ");
}

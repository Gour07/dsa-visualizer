let inserted = false;

function insert() {
    let val = document.getElementById("value").value;
    if (val === "") return;

    if (!inserted) {
        document.getElementById("root").innerText = val;
        inserted = true;
        setStatus("Root node inserted");
    } else if (document.getElementById("left").innerText === "Left") {
        document.getElementById("left").innerText = val;
        setStatus("Inserted as left child");
    } else if (document.getElementById("right").innerText === "Right") {
        document.getElementById("right").innerText = val;
        setStatus("Inserted as right child");
    } else {
        setStatus("Tree full (demo)");
    }
}

function setStatus(msg) {
    document.getElementById("status").innerText = msg;
}

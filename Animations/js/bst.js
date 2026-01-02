let tree = {};

function insert() {
    let val = Number(document.getElementById("value").value);
    if (!val && val !== 0) return;

    if (!tree.root) {
        tree.root = val;
        document.getElementById("n0").innerText = val;
        status("Inserted as ROOT");
        return;
    }

    // Level 1
    if (val < tree.root) {
        if (!tree.left) {
            tree.left = val;
            document.getElementById("n1").innerText = val;
            status(val + " < " + tree.root + " → LEFT");
            return;
        }
        // Level 2 (left-left / left-right)
        if (val < tree.left && !tree.leftLeft) {
            tree.leftLeft = val;
            document.getElementById("n3").innerText = val;
            status("Inserted at LEFT → LEFT");
            return;
        }
        if (val > tree.left && !tree.leftRight) {
            tree.leftRight = val;
            document.getElementById("n4").innerText = val;
            status("Inserted at LEFT → RIGHT");
            return;
        }
    }

    if (val > tree.root) {
        if (!tree.right) {
            tree.right = val;
            document.getElementById("n2").innerText = val;
            status(val + " > " + tree.root + " → RIGHT");
            return;
        }
        // Level 2 (right-left / right-right)
        if (val < tree.right && !tree.rightLeft) {
            tree.rightLeft = val;
            document.getElementById("n5").innerText = val;
            status("Inserted at RIGHT → LEFT");
            return;
        }
        if (val > tree.right && !tree.rightRight) {
            tree.rightRight = val;
            document.getElementById("n6").innerText = val;
            status("Inserted at RIGHT → RIGHT");
            return;
        }
    }

    status("Level-3 full (demo limit)");
}

function status(msg) {
    document.getElementById("status").innerText = msg;
}

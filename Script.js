
let balance = 50000;

let stocks = {
    TCS: 3200,
    Infosys: 1550
};

let holdings = {
    TCS: 0,
    Infosys: 0
};

function buyStock() {
    let stock = document.getElementById("stock").value;
    let quantity = Number(document.getElementById("quantity").value);

    if (quantity <= 0 || !Number.isInteger(quantity)) {
        alert("Invalid Quantity");
        return;
    }

    let total = stocks[stock] * quantity;

    if (total > balance) {
        alert("Low Balance");
        return;
    }

    balance -= total;
    holdings[stock] += quantity;

    updateDisplay();
    alert("Stock Bought Successfully!");
}

function sellStock() {
    let stock = document.getElementById("stock").value;
    let quantity = Number(document.getElementById("quantity").value);

    if (quantity <= 0 || !Number.isInteger(quantity)) {
        alert("Invalid Quantity");
        return;
    }

    if (quantity > holdings[stock]) {
        alert("No Stocks Available");
        return;
    }

    balance += stocks[stock] * quantity;
    holdings[stock] -= quantity;

    updateDisplay();
    alert("Stock Sold Successfully!");
}

function updateDisplay() {
    document.getElementById("balance").innerText =
        "₹" + balance;

    document.getElementById("tcsHolding").innerText =
        holdings.TCS;

    document.getElementById("infosysHolding").innerText =
        holdings.Infosys;
}

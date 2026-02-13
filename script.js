const form = document.getElementById("transactionForm");
const transactionList = document.getElementById("transactionList");
const totalIncomeEl = document.getElementById("totalIncome");
const totalExpenseEl = document.getElementById("totalExpense");
const balanceEl = document.getElementById("balance");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateSummary() {
    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }
    });

    totalIncomeEl.textContent = "$" + income.toFixed(2);
    totalExpenseEl.textContent = "$" + expense.toFixed(2);
    balanceEl.textContent = "$" + (income - expense).toFixed(2);
}

function renderTransactions() {
    transactionList.innerHTML = "";

    transactions.forEach((transaction, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${transaction.date}</td>
            <td>${transaction.description}</td>
            <td>${transaction.type}</td>
            <td>Rs.${transaction.amount.toFixed(2)}</td>
            <td>
                <button class="delete-btn" onclick="deleteTransaction(${index})">
                    Delete
                </button>
            </td>
        `;

        transactionList.appendChild(row);
    });
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    saveTransactions();
    renderTransactions();
    updateSummary();
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = document.getElementById("description").value;
    const amount = parseFloat(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const date = document.getElementById("date").value;

    if (!description || !amount || !type || !date) {
        alert("Please fill all fields");
        return;
    }

    const transaction = {
        description,
        amount,
        type,
        date
    };

    transactions.push(transaction);
    saveTransactions();
    renderTransactions();
    updateSummary();

    form.reset();
});

renderTransactions();
updateSummary();

/*
    StudentWallet - Student Budget Tracker
    Developer: Amon Euteneier
    Course: MTM6302
    Final Project
*/

// ========================================
// 1. APPLICATION DATA
// ========================================

const storageKey = "studentWalletData";

let monthlyBudget = 0;
let transactions = [];
let editingId = null;

const categories = [
    "Food and Groceries",
    "Transportation",
    "Rent and Housing",
    "Education and School Supplies",
    "Entertainment",
    "Shopping",
    "Subscriptions",
    "Other"
];

// ========================================
// 2. DOM ELEMENTS
// ========================================

const budgetForm = document.querySelector("#budget-form");
const budgetAmount = document.querySelector("#budget-amount");

const transactionForm = document.querySelector("#transaction-form");
const descriptionInput = document.querySelector("#description");
const amountInput = document.querySelector("#amount");
const typeInput = document.querySelector("#type");
const categoryInput = document.querySelector("#category");
const dateInput = document.querySelector("#date");

const transactionSubmit = document.querySelector("#transaction-submit");
const transactionHeading = document.querySelector("#transaction-form-heading");
const cancelEditButton = document.querySelector("#cancel-edit");

const totalIncomeDisplay = document.querySelector("#total-income");
const totalExpensesDisplay = document.querySelector("#total-expenses");
const availableBalanceDisplay = document.querySelector("#available-balance");
const monthlyBudgetDisplay = document.querySelector("#monthly-budget");
const remainingBudgetDisplay = document.querySelector("#remaining-budget");
const budgetWarning = document.querySelector("#budget-warning");

const categoryBreakdown = document.querySelector("#category-breakdown");
const transactionList = document.querySelector("#transaction-list");

const emptyCategories = document.querySelector("#empty-categories");
const emptyTransactions = document.querySelector("#empty-transactions");

const budgetSuccess = document.querySelector("#budget-success");
const budgetError = document.querySelector("#budget-error");

const transactionSuccess = document.querySelector("#transaction-success");
const transactionError = document.querySelector("#transaction-error");

const historyFeedback = document.querySelector("#history-feedback");

const resetButton = document.querySelector("#reset-app");
const resetFeedback = document.querySelector("#reset-feedback");

// ========================================
// 3. HELPER FUNCTIONS
// ========================================

// Format numbers as Canadian dollars.
function formatMoney(amount) {
    return amount.toLocaleString("en-CA", {
        style: "currency",
        currency: "CAD"
    });
}

// Round financial calculations to two decimal places.
function roundMoney(amount) {
    return Math.round(amount * 100) / 100;
}

// Check whether an amount is valid.
function validAmount(amount) {
    return Number.isFinite(amount) &&
        amount > 0 &&
        Math.abs(amount * 100 - Math.round(amount * 100)) < 0.000001;
}

// Check whether a date is valid.
function validDate(date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return false;
    }

    const parsedDate = new Date(date + "T12:00:00");

    if (Number.isNaN(parsedDate.getTime())) {
        return false;
    }

    const parts = date.split("-").map(Number);

    return parsedDate.getFullYear() === parts[0] &&
        parsedDate.getMonth() + 1 === parts[1] &&
        parsedDate.getDate() === parts[2];
}

// Get transactions from the current calendar month.
function getMonthlyTransactions() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");

    const currentMonth = `${year}-${month}`;

    return transactions.filter(function (transaction) {
        return transaction.date.startsWith(currentMonth);
    });
}

// Display a success or error message.
function showFeedback(element, message, isError = false) {
    element.textContent = message;
    element.classList.toggle("error", isError);
    element.classList.toggle("success", !isError);
    element.setAttribute("role", isError ? "alert" : "status");
    element.hidden = false;
}

// Hide previous feedback messages.
function clearFeedback() {
    const messages = [
        budgetSuccess,
        budgetError,
        transactionSuccess,
        transactionError,
        historyFeedback,
        resetFeedback
    ];

    messages.forEach(function (message) {
        message.hidden = true;
    });
}

// Remove invalid input styles.
function clearInvalidFields() {
    document.querySelectorAll('[aria-invalid="true"]')
        .forEach(function (element) {
            element.removeAttribute("aria-invalid");
        });
}

// ========================================
// 4. LOCAL STORAGE
// ========================================

function saveData() {
    const data = {
        monthlyBudget: monthlyBudget,
        transactions: transactions
    };

    try {
        localStorage.setItem(storageKey, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error("Unable to save StudentWallet data:", error);
        return false;
    }
}

function loadData() {
    try {
        const savedData = localStorage.getItem(storageKey);

        if (!savedData) {
            return true;
        }

        const data = JSON.parse(savedData);

        if (!data || typeof data !== "object") {
            throw new Error("Invalid saved data.");
        }

        if (
            typeof data.monthlyBudget !== "number" ||
            (data.monthlyBudget !== 0 && !validAmount(data.monthlyBudget))
        ) {
            throw new Error("Invalid saved budget.");
        }

        if (!Array.isArray(data.transactions)) {
            throw new Error("Invalid transaction list.");
        }

        const validTransactions = data.transactions.every(function (transaction) {
            return transaction &&
                typeof transaction.id === "string" &&
                typeof transaction.description === "string" &&
                transaction.description.trim() !== "" &&
                validAmount(transaction.amount) &&
                ["income", "expense"].includes(transaction.type) &&
                categories.includes(transaction.category) &&
                validDate(transaction.date);
        });

        const uniqueIds = new Set(
            data.transactions.map(function (transaction) {
                return transaction.id;
            })
        );

        if (!validTransactions || uniqueIds.size !== data.transactions.length) {
            throw new Error("Invalid saved transactions.");
        }

        monthlyBudget = data.monthlyBudget;
        transactions = data.transactions;

        return true;

    } catch (error) {
        console.error("Unable to load StudentWallet data:", error);

        monthlyBudget = 0;
        transactions = [];

        return false;
    }
}

// ========================================
// 5. F1 - MONTHLY BUDGET
// ========================================

function validateBudget(amount) {
    return validAmount(amount);
}

function setBudget(event) {
    event.preventDefault();

    clearFeedback();
    clearInvalidFields();

    const amount = Number(budgetAmount.value);

    if (!validateBudget(amount)) {
        budgetAmount.setAttribute("aria-invalid", "true");

        showFeedback(
            budgetError,
            "Please enter a budget greater than zero with no more than two decimal places.",
            true
        );

        budgetAmount.focus();
        return;
    }

    monthlyBudget = roundMoney(amount);

    displayDashboard();

    if (saveData()) {
        showFeedback(
            budgetSuccess,
            "Monthly budget saved successfully."
        );
    } else {
        showFeedback(
            budgetError,
            "Budget updated, but it could not be saved in this browser.",
            true
        );
    }
}

// ========================================
// 6. F2 - INCOME AND EXPENSES
// ========================================

// Read information from the transaction form.
function readTransactionForm() {
    return {
        description: descriptionInput.value.trim(),
        amount: Number(amountInput.value),
        type: typeInput.value,
        category: categoryInput.value,
        date: dateInput.value
    };
}

// Validate transaction information.
function validateTransaction(transaction) {

    if (transaction.description === "") {
        descriptionInput.setAttribute("aria-invalid", "true");
        descriptionInput.focus();

        return "Please enter a transaction description.";
    }

    if (!validAmount(transaction.amount)) {
        amountInput.setAttribute("aria-invalid", "true");
        amountInput.focus();

        return "Please enter an amount greater than zero with no more than two decimal places.";
    }

    if (
        transaction.type !== "income" &&
        transaction.type !== "expense"
    ) {
        typeInput.setAttribute("aria-invalid", "true");
        typeInput.focus();

        return "Please select a transaction type.";
    }

    if (!categories.includes(transaction.category)) {
        categoryInput.setAttribute("aria-invalid", "true");
        categoryInput.focus();

        return "Please select a valid category.";
    }

    if (!validDate(transaction.date)) {
        dateInput.setAttribute("aria-invalid", "true");
        dateInput.focus();

        return "Please enter a valid date.";
    }

    return "";
}

// Add a new transaction.
function addTransaction(transaction) {

    const newTransaction = {
        id: Date.now().toString() + "-" +
            Math.random().toString(36).slice(2, 10),
        description: transaction.description,
        amount: roundMoney(transaction.amount),
        type: transaction.type,
        category: transaction.category,
        date: transaction.date
    };

    transactions.push(newTransaction);

    updateInterface();

    const saved = saveData();

    resetTransactionForm();

    if (saved) {
        showFeedback(
            transactionSuccess,
            "Transaction added successfully."
        );
    } else {
        showFeedback(
            transactionError,
            "Transaction added, but it could not be saved.",
            true
        );
    }
}

// Handle both adding and editing transactions.
function handleTransactionSubmit(event) {
    event.preventDefault();

    clearFeedback();
    clearInvalidFields();

    const transaction = readTransactionForm();
    const errorMessage = validateTransaction(transaction);

    if (errorMessage !== "") {
        showFeedback(transactionError, errorMessage, true);
        return;
    }

    if (editingId === null) {
        addTransaction(transaction);
    } else {
        editTransaction(transaction);
    }
}

// ========================================
// 7. F3 - EXPENSE CATEGORIES
// ========================================

function calculateCategories() {
    const categoryTotals = {};

    categories.forEach(function (category) {
        categoryTotals[category] = 0;
    });

    const expenses = getMonthlyTransactions().filter(
        function (transaction) {
            return transaction.type === "expense";
        }
    );

    expenses.forEach(function (transaction) {
        categoryTotals[transaction.category] += transaction.amount;
    });

    return categoryTotals;
}

function displayCategories() {
    const categoryTotals = calculateCategories();

    const totalExpenses = calculateTotals().totalExpenses;

    categoryBreakdown.textContent = "";

    if (totalExpenses === 0) {
        categoryBreakdown.hidden = true;
        emptyCategories.hidden = false;
        return;
    }

    categoryBreakdown.hidden = false;
    emptyCategories.hidden = true;

    categories.forEach(function (category) {

        const amount = roundMoney(categoryTotals[category]);

        if (amount === 0) {
            return;
        }

        const categoryItem = document.createElement("div");
        categoryItem.classList.add("category-item");

        const categoryLabel = document.createElement("div");
        categoryLabel.classList.add("category-label");

        const name = document.createElement("span");
        name.textContent = category;

        const value = document.createElement("span");
        value.textContent = formatMoney(amount);

        categoryLabel.append(name, value);

        const progress = document.createElement("progress");

        progress.max = totalExpenses;
        progress.value = amount;

        progress.setAttribute(
            "aria-label",
            `${category}: ${formatMoney(amount)}`
        );

        categoryItem.append(categoryLabel, progress);

        categoryBreakdown.appendChild(categoryItem);
    });
}

// ========================================
// 8. F4 - FINANCIAL OVERVIEW
// ========================================

function calculateTotals() {

    const monthlyTransactions = getMonthlyTransactions();

    const income = monthlyTransactions.filter(
        function (transaction) {
            return transaction.type === "income";
        }
    );

    const expenses = monthlyTransactions.filter(
        function (transaction) {
            return transaction.type === "expense";
        }
    );

    const totalIncome = roundMoney(income.reduce(
        function (total, transaction) {
            return total + transaction.amount;
        }, 0
    ));

    const totalExpenses = roundMoney(expenses.reduce(
        function (total, transaction) {
            return total + transaction.amount;
        }, 0
    ));

    const availableBalance = roundMoney(
        totalIncome - totalExpenses
    );

    const remainingBudget = roundMoney(
        monthlyBudget - totalExpenses
    );

    return {
        totalIncome: totalIncome,
        totalExpenses: totalExpenses,
        availableBalance: availableBalance,
        remainingBudget: remainingBudget
    };
}

function displayDashboard() {

    const totals = calculateTotals();

    totalIncomeDisplay.textContent =
        formatMoney(totals.totalIncome);

    totalExpensesDisplay.textContent =
        formatMoney(totals.totalExpenses);

    availableBalanceDisplay.textContent =
        formatMoney(totals.availableBalance);

    monthlyBudgetDisplay.textContent =
        formatMoney(monthlyBudget);

    remainingBudgetDisplay.textContent =
        formatMoney(totals.remainingBudget);

    if (monthlyBudget === 0) {
        budgetWarning.textContent =
            "Set a monthly budget to track your spending limit.";

        budgetWarning.hidden = false;

        remainingBudgetDisplay.classList.remove("negative-value");

    } else if (totals.remainingBudget < 0) {

        budgetWarning.textContent =
            "You have exceeded your monthly budget.";

        budgetWarning.hidden = false;

        remainingBudgetDisplay.classList.add("negative-value");

    } else {

        budgetWarning.hidden = true;

        remainingBudgetDisplay.classList.remove("negative-value");
    }

    availableBalanceDisplay.classList.toggle(
        "negative-value",
        totals.availableBalance < 0
    );
}

// ========================================
// 9. F5 - TRANSACTION HISTORY
// ========================================

function displayTransactions() {

    transactionList.textContent = "";

    if (transactions.length === 0) {
        transactionList.hidden = true;
        emptyTransactions.hidden = false;
        return;
    }

    transactionList.hidden = false;
    emptyTransactions.hidden = true;

    // Sort a copy of the array by date.
    const sortedTransactions = [...transactions].sort(
        function (a, b) {
            return b.date.localeCompare(a.date);
        }
    );

    sortedTransactions.forEach(function (transaction) {

        const item = document.createElement("li");
        item.classList.add("transaction");
        item.dataset.id = transaction.id;

        const details = document.createElement("div");
        details.classList.add("transaction-details");

        const title = document.createElement("h3");
        title.textContent = transaction.description;

        const category = document.createElement("p");
        category.textContent = transaction.category +
            (transaction.type === "income" ? " · Income" : " · Expense");

        const date = document.createElement("time");
        date.dateTime = transaction.date;

        date.textContent = new Date(
            transaction.date + "T12:00:00"
        ).toLocaleDateString("en-CA", {
            year: "numeric",
            month: "short",
            day: "numeric"
        });

        details.append(title, category, date);

        const controls = document.createElement("div");
        controls.classList.add("transaction-controls");

        const amount = document.createElement("p");

        if (transaction.type === "income") {
            amount.classList.add("income-amount");
            amount.textContent = "+" + formatMoney(transaction.amount);
        } else {
            amount.classList.add("expense-amount");
            amount.textContent = "-" + formatMoney(transaction.amount);
        }

        const actions = document.createElement("div");
        actions.classList.add("action-buttons");

        const editButton = document.createElement("button");

        editButton.type = "button";
        editButton.classList.add("edit-btn");
        editButton.textContent = "Edit";

        editButton.setAttribute(
            "aria-label",
            "Edit " + transaction.description
        );

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.classList.add("delete-btn");
        deleteButton.textContent = "Delete";

        deleteButton.setAttribute(
            "aria-label",
            "Delete " + transaction.description
        );

        actions.append(editButton, deleteButton);
        controls.append(amount, actions);
        item.append(details, controls);

        transactionList.appendChild(item);
    });
}

// ========================================
// 10. EDIT TRANSACTION
// ========================================

function startEdit(id) {

    const transaction = transactions.find(
        function (item) {
            return item.id === id;
        }
    );

    if (!transaction) {
        return;
    }

    clearFeedback();
    clearInvalidFields();

    editingId = id;

    descriptionInput.value = transaction.description;
    amountInput.value = transaction.amount;
    typeInput.value = transaction.type;
    categoryInput.value = transaction.category;
    dateInput.value = transaction.date;

    transactionHeading.textContent = "Edit Transaction";
    transactionSubmit.textContent = "Save Changes";

    cancelEditButton.hidden = false;

    descriptionInput.focus();
}

function editTransaction(updatedTransaction) {

    const transaction = transactions.find(
        function (item) {
            return item.id === editingId;
        }
    );

    if (!transaction) {
        showFeedback(
            transactionError,
            "Transaction could not be found.",
            true
        );

        return;
    }

    transaction.description = updatedTransaction.description;
    transaction.amount = roundMoney(updatedTransaction.amount);
    transaction.type = updatedTransaction.type;
    transaction.category = updatedTransaction.category;
    transaction.date = updatedTransaction.date;

    updateInterface();

    const saved = saveData();

    resetTransactionForm();

    if (saved) {
        showFeedback(
            transactionSuccess,
            "Transaction updated successfully."
        );
    } else {
        showFeedback(
            transactionError,
            "Transaction updated, but changes could not be saved.",
            true
        );
    }
}

function resetTransactionForm() {

    transactionForm.reset();

    editingId = null;

    transactionHeading.textContent = "Add Transaction";
    transactionSubmit.textContent = "Add Transaction";

    cancelEditButton.hidden = true;

    clearInvalidFields();
}

function cancelEdit() {

    resetTransactionForm();
    clearFeedback();

    descriptionInput.focus();
}

// ========================================
// 11. DELETE TRANSACTION
// ========================================

function deleteTransaction(id) {

    const transaction = transactions.find(
        function (item) {
            return item.id === id;
        }
    );

    if (!transaction) {
        return;
    }

    const confirmed = confirm(
        `Are you sure you want to delete "${transaction.description}"?`
    );

    if (!confirmed) {
        return;
    }

    clearFeedback();

    transactions = transactions.filter(
        function (item) {
            return item.id !== id;
        }
    );

    if (editingId === id) {
        resetTransactionForm();
    }

    updateInterface();

    if (saveData()) {
        showFeedback(
            historyFeedback,
            "Transaction deleted successfully."
        );
    } else {
        showFeedback(
            historyFeedback,
            "Transaction deleted, but changes could not be saved.",
            true
        );
    }

    const nextButton = transactionList.querySelector(".edit-btn");

    if (nextButton) {
        nextButton.focus();
    } else {
        descriptionInput.focus();
    }
}

// ========================================
// 12. RESET APPLICATION
// ========================================

function resetApp() {

    const confirmed = confirm(
        "Are you sure you want to reset all budget and transaction data?"
    );

    if (!confirmed) {
        return;
    }

    clearFeedback();

    try {
        localStorage.removeItem(storageKey);
    } catch (error) {

        showFeedback(
            resetFeedback,
            "Saved data could not be cleared.",
            true
        );

        return;
    }

    monthlyBudget = 0;
    transactions = [];
    editingId = null;

    budgetForm.reset();
    budgetAmount.value = "";

    resetTransactionForm();

    updateInterface();

    showFeedback(
        resetFeedback,
        "All saved data has been cleared."
    );
}

// ========================================
// 13. UPDATE INTERFACE
// ========================================

function updateInterface() {
    displayDashboard();
    displayCategories();
    displayTransactions();
}

// ========================================
// 14. EVENT LISTENERS
// ========================================

function registerEvents() {

    budgetForm.addEventListener("submit", setBudget);

    transactionForm.addEventListener(
        "submit",
        handleTransactionSubmit
    );

    cancelEditButton.addEventListener("click", cancelEdit);

    resetButton.addEventListener("click", resetApp);

    typeInput.addEventListener("change", function () {

        if (typeInput.value === "income") {
            categoryInput.value = "Other";
        }

        categoryInput.removeAttribute("aria-invalid");
    });

    // Handle edit and delete buttons.
    transactionList.addEventListener("click", function (event) {

        const button = event.target.closest("button");

        if (!button) {
            return;
        }

        const item = button.closest(".transaction");

        if (!item) {
            return;
        }

        const id = item.dataset.id;

        if (button.classList.contains("edit-btn")) {
            startEdit(id);
        }

        if (button.classList.contains("delete-btn")) {
            deleteTransaction(id);
        }
    });

    // Remove invalid styles when inputs are corrected.
    document.querySelectorAll("input, select").forEach(
        function (element) {

            element.addEventListener("input", function () {
                element.removeAttribute("aria-invalid");
            });
        }
    );
}

// ========================================
// 15. APPLICATION STARTUP
// ========================================

function initializeApp() {

    // Use custom JavaScript validation messages.
    budgetForm.noValidate = true;
    transactionForm.noValidate = true;

    clearFeedback();

    const loaded = loadData();

    budgetAmount.value =
        monthlyBudget > 0 ? monthlyBudget : "";

    resetTransactionForm();

    updateInterface();

    registerEvents();

    if (!loaded) {
        showFeedback(
            historyFeedback,
            "Saved data could not be loaded. An empty dashboard is being displayed.",
            true
        );
    }

    // Replace the prototype message.
    const prototypeNote = document.querySelector(".prototype-note");

    if (prototypeNote) {
        prototypeNote.textContent =
            "Financial overview for the current month. All amounts are in CAD.";
    }
}

initializeApp();
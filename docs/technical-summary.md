# StudentWallet – Technical Summary

**Developer:** Amon Euteneier  
**Course:** MTM6302 – Web Development with JavaScript  
**Project:** StudentWallet – Student Budget Tracker

## 1. Variables

Variables are used to store and update application information.

- `monthlyBudget` stores the user's monthly budget.
- `transactions` stores the collection of income and expense transactions.
- `editingId` keeps track of the transaction being edited.
- `storageKey` stores the name of the Local Storage key.

I used `let` for values that change and `const` for values that remain the same.

## 2. Objects and Arrays

Each transaction is stored as an object containing an ID, description, amount, type, category and date.

The transaction objects are stored inside the `transactions` array. This allows the application to manage multiple transactions.

Array methods used include:

- `push()` to add transactions.
- `find()` to locate transactions.
- `filter()` to remove transactions and separate income from expenses.
- `reduce()` to calculate financial totals.
- `sort()` to organize transaction history by date.
- `forEach()` to display transactions and expense categories.

## 3. Functions

The JavaScript is organized into named functions with different responsibilities.

Examples include:

- `setBudget()` – validates and updates the monthly budget.
- `addTransaction()` – creates and stores a new transaction.
- `editTransaction()` – updates an existing transaction.
- `deleteTransaction()` – removes a selected transaction.
- `calculateTotals()` – calculates financial totals.
- `updateInterface()` – updates the dashboard, categories and transaction history.
- `resetApp()` – clears the application data.

Using functions helps keep the code organized and reduces repeated code.

## 4. Logic

Conditional statements are used to make decisions throughout the application.

The `validateBudget()` and `validateTransaction()` functions check whether user input is valid.

Conditional statements also determine whether the user is adding or editing a transaction, whether the budget has been exceeded and whether empty-state messages should appear.

Confirmation messages are used before deleting transactions or resetting saved data.

## 5. Updating the DOM

JavaScript updates the website based on the current application data.

The `displayDashboard()` function updates financial amounts using `textContent`.

The `displayTransactions()` and `displayCategories()` functions use `createElement()` and `appendChild()` to generate content dynamically.

CSS classes and the `hidden` property are used to display feedback messages, negative balances and empty states.

## 6. DOM Events

The `registerEvents()` function connects user actions to the application's functions using `addEventListener()`.

The application uses:

- Submit events for the budget and transaction forms.
- Click events for editing, deleting, cancelling and resetting.
- Change events for transaction type selection.
- Input events to remove invalid input styles.

Form submissions use `preventDefault()` to stop the page from reloading.

## 7. Local Storage

Local Storage allows users to keep their budget and transactions after refreshing the website.

The application uses the project-specific key `studentWalletData`.

The `saveData()` function converts the application data into JSON using `JSON.stringify()` and saves it using `localStorage.setItem()`.

The `loadData()` function checks for saved information and restores it using `JSON.parse()`.

The `resetApp()` function removes only the StudentWallet storage key using `localStorage.removeItem()`.

Error handling is included for problems with saving, loading or clearing data.

## Application Structure

- `index.html` – application structure, forms and content areas.
- `css/style.css` – responsive layout, colours, typography and interface states.
- `js/script.js` – application logic, validation, DOM updates and Local Storage.
- `docs/` – planning documents, communication, testing and reflection.

## Data Sources and Dependencies

StudentWallet uses information entered directly by the user. No external API, JavaScript framework, database or server is required.

The application is built using HTML, CSS and vanilla JavaScript and is published through GitHub Pages.
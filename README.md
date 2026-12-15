# StudentWallet – Student Budget Tracker

## Project Information

- **Developer:** Amon Euteneier
- **Client:** Katok Mujing
- **Course:** MTM6302 – Web Development with JavaScript
- **Project Status:** Final Development Complete

## Live Website

[StudentWallet – GitHub Pages](https://amoneute.github.io/mtm6302-final-amon-euteneier/)

## Project Overview

StudentWallet is a responsive budgeting application designed for college students who want to manage their income, expenses and monthly spending.

The application allows users to set a monthly budget, record transactions, view spending categories and track their financial situation.

## Features

| Feature | Description | Status |
|---|---|---|
| F1 – Monthly Budget | Set and update a monthly spending budget. | Implemented |
| F2 – Income and Expenses | Record income and expense transactions. | Implemented |
| F3 – Expense Categories | View spending organized by category. | Implemented |
| F4 – Financial Overview | View income, expenses, available balance and remaining budget. | Implemented |
| F5 – Transaction History | View, edit and delete recorded transactions. | Implemented |

### Additional Functionality

- Local Storage
- Input validation
- Success and error messages
- Overspending warnings
- Empty application states
- Reset functionality
- Responsive layouts
- Keyboard-accessible controls

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Local Storage
- GitHub Pages
- Visual Studio Code

## How to Use

1. Open the published website.
2. Enter a monthly budget and save it.
3. Enter a transaction description, amount, type, category and date.
4. Add the transaction.
5. Review the financial overview and expense categories.
6. Use the transaction history to edit or delete existing transactions.
7. Use the reset button to clear saved application data when needed.

## Local Setup

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using Live Server.
4. The application will run directly in the browser.

No additional packages or installations are required.

## JavaScript Concepts

The application demonstrates all seven required JavaScript concepts:

- Variables
- Objects
- Functions
- Logic and conditional statements
- DOM updates
- DOM events
- Local Storage

Arrays and array methods are also used to manage transactions and calculate financial totals.

## Data Sources and Storage

All financial information is entered directly by the user. The application does not use external APIs, databases or banking services.

Data is saved using the Local Storage key `studentWalletData`.

The application uses `JSON.stringify()` to save data and `JSON.parse()` to restore it.

Refreshing the browser preserves saved information. Resetting the application removes only the StudentWallet storage key.

All financial amounts are displayed in Canadian dollars (CAD).

## Responsive Design and Accessibility

The application uses a mobile-first layout with responsive breakpoints for tablet and desktop screens.

Accessibility features include semantic HTML, labelled form inputs, visible keyboard focus, feedback messages and accessible button labels.

## Project Documentation

- [Client Brief](docs/StudentWallet-Client-Brief.pdf)
- [Application Plan](docs/StudentWallet-Application-Plan.pdf)
- [Communication Log](docs/communication-log.md)
- [Progress Note](docs/progress-note.md)
- [Prototype Screenshots](docs/screenshots/)
- [Final Testing Record](docs/testing-record.md)
- [Technical Summary](docs/technical-summary.md)
- [Final Reflection](docs/reflection.md)

## Development Milestones

| Milestone | Status |
|---
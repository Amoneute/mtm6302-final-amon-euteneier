/*
    StudentWallet - Student Budget Tracker
    Developer: Amon Euteneier
    Course: MTM6302
    Milestone 3 - JavaScript Implementation Plan

    The HTML and CSS interface is complete.
    The following comments describe the planned JavaScript.
    Application functionality will be implemented for the final submission.
*/


// ========================================
// 1. VARIABLES AND APPLICATION DATA
// ========================================

// Create a monthlyBudget variable with a starting value of 0.

// Create an empty transactions array.

// Each transaction will be an object containing:
// - id: unique identifier
// - description: string
// - amount: positive number
// - type: income or expense
// - category: string
// - date: string

// Create an array containing the eight expense categories:
// Food and Groceries
// Transportation
// Rent and Housing
// Education and School Supplies
// Entertainment
// Shopping
// Subscriptions
// Other

// Create an editingId variable with a starting value of null.
// This will track which transaction is being edited.

// Use "studentWalletData" as the Local Storage key.


// ========================================
// 2. DOM ELEMENTS
// ========================================

// Use document.querySelector() to select:

// Budget form:
// #budget-form
// #budget-amount

// Transaction form:
// #transaction-form
// #description
// #amount
// #type
// #category
// #date
// #transaction-submit
// #transaction-form-heading
// #cancel-edit

// Financial overview:
// #total-income
// #total-expenses
// #available-balance
// #monthly-budget
// #remaining-budget
// #budget-warning

// Result areas:
// #category-breakdown
// #transaction-list
// #empty-categories
// #empty-transactions

// Feedback messages:
// #budget-success
// #budget-error
// #transaction-success
// #transaction-error
// #history-feedback
// #reset-feedback

// Reset button:
// #reset-app


// ========================================
// 3. APPLICATION STARTUP
// ========================================

// Create an initializeApp() function.

// 1. Call loadData() to check for saved data.
// 2. If saved data exists, restore the budget and transactions.
// 3. If no saved data exists, use 0 and an empty array.
// 4. If saved data cannot be read, use the empty starting state
//    and display a message explaining the problem.
// 5. Display the current budget in the budget input.
// 6. Call displayDashboard().
// 7. Call displayCategories().
// 8. Call displayTransactions().
// 9. Register the event listeners.

// The sample HTML transactions will be replaced with actual
// application data when JavaScript is implemented.


// ========================================
// 4. EVENT LISTENERS
// ========================================

// Add a submit event listener to the budget form.
// Call setBudget() when the form is submitted.

// Add a submit event listener to the transaction form.
// If editingId is null, call addTransaction().
// Otherwise, call editTransaction().

// Add a change event listener to the transaction type input.
// If the type is income, allow the Other category.
// If the type is expense, require a valid expense category.

// Add a click event listener to the transaction list.
// Check whether the clicked button is Edit or Delete.
// Find the transaction ID using its data-id attribute.

// Add a click event listener to the cancel edit button.
// Clear the form and return it to add mode.

// Add a click event listener to the reset button.
// Call resetApp().


// ========================================
// 5. F1 - MONTHLY BUDGET
// ========================================

// Create a validateBudget() function.

// 1. Convert the budget input into a number.
// 2. Check that the input is not empty.
// 3. Check that the number is finite and greater than 0.
// 4. Return whether the budget is valid.

// Create a setBudget() function.

// 1. Prevent the form from reloading the page.
// 2. Read the budget input.
// 3. Call validateBudget().
// 4. If invalid, display an error and stop.
// 5. Keep the previous budget if validation fails.
// 6. If valid, update monthlyBudget.
// 7. Call displayDashboard().
// 8. Call saveData().
// 9. Hide the error message.
// 10. Display a success message if saving succeeds.


// ========================================
// 6. F2 - ADD INCOME AND EXPENSES
// ========================================

// Create a validateTransaction() function.

// 1. Check that the description is not empty after trimming.
// 2. Convert the amount into a number.
// 3. Check that the amount is finite and greater than 0.
// 4. Check that the type is income or expense.
// 5. Check that the category is valid.
// 6. Require an expense category for expense transactions.
// 7. Check that a valid date has been entered.
// 8. Return whether the transaction is valid.

// Create an addTransaction() function.

// 1. Prevent the form from reloading the page.
// 2. Read the description, amount, type, category and date.
// 3. Trim unnecessary spaces from the description.
// 4. Call validateTransaction().
// 5. If invalid, show an error and stop.
// 6. Create a transaction object with a unique ID.
// 7. Add the object to the transactions array using push().
// 8. Call displayDashboard().
// 9. Call displayCategories().
// 10. Call displayTransactions().
// 11. Call saveData().
// 12. Reset the transaction form.
// 13. Hide the error message.
// 14. Display confirmation if saving succeeds.


// ========================================
// 7. F3 - EXPENSE CATEGORIES
// ========================================

// Create a calculateCategories() function.

// 1. Filter the transactions array to include expenses
//    from the current calendar month.
// 2. Create an object to store each category total.
// 3. Start each category total at 0.
// 4. Loop through the filtered expense transactions.
// 5. Add each expense amount to its category total.
// 6. Return the category totals.

// Create a displayCategories() function.

// 1. Call calculateCategories().
// 2. Clear the existing category breakdown.
// 3. If there are no expenses, show the empty message.
// 4. Otherwise, hide the empty message.
// 5. Loop through the categories with recorded expenses.
// 6. Display each category name and total amount.
// 7. Calculate its share of total monthly expenses.
// 8. Update the progress bar for each category.
// 9. Avoid dividing by zero when there are no expenses.


// ========================================
// 8. F4 - FINANCIAL OVERVIEW
// ========================================

// Create a calculateTotals() function.

// 1. Filter transactions to the current calendar month.
// 2. Filter those transactions by income.
// 3. Use reduce() to calculate total income.
// 4. Filter those transactions by expense.
// 5. Use reduce() to calculate total expenses.
// 6. Calculate available balance:
//    total income - total expenses.
// 7. Calculate remaining budget:
//    monthly budget - total expenses.
// 8. Return the calculated values in an object.

// Create a displayDashboard() function.

// 1. Call calculateTotals().
// 2. Update the total income element using textContent.
// 3. Update the total expenses element.
// 4. Update the available balance element.
// 5. Update the monthly budget element.
// 6. Update the remaining budget element.
// 7. Format all amounts as Canadian dollars.
// 8. Display $0.00 when no data is available.
// 9. If expenses exceed the budget, show the budget warning.
// 10. Otherwise, hide the budget warning.
// 11. Use text and colour to communicate overspending.


// ========================================
// 9. F5 - DISPLAY TRANSACTION HISTORY
// ========================================

// Create a displayTransactions() function.

// 1. Clear the current transaction list.
// 2. Check whether the transactions array is empty.
// 3. If empty, show the empty transaction message.
// 4. Otherwise, hide the empty message.
// 5. Sort a copy of the transactions by date, newest first.
// 6. Loop through the transactions.
// 7. Create a list item for each transaction.
// 8. Display its description, category, date and amount.
// 9. Use textContent for user-entered information.
// 10. Display a plus sign for income.
// 11. Display a minus sign for expenses.
// 12. Add the appropriate income or expense CSS class.
// 13. Create Edit and Delete buttons.
// 14. Give each button a descriptive accessible label.
// 15. Store the transaction ID using a data-id attribute.
// 16. Append the list item to the transaction list.


// ========================================
// 10. F5 - EDIT TRANSACTION
// ========================================

// When an Edit button is clicked:

// 1. Find the matching transaction using find().
// 2. Store its ID in editingId.
// 3. Fill the transaction form with its existing information.
// 4. Change the form heading to "Edit Transaction".
// 5. Change the submit button to "Save Changes".
// 6. Show the Cancel Edit button.
// 7. Move keyboard focus to the description input.

// Create an editTransaction() function.

// 1. Prevent the form from reloading the page.
// 2. Read the updated form values.
// 3. Call validateTransaction().
// 4. If invalid, display an error and stop.
// 5. Keep the original transaction unchanged if invalid.
// 6. Find the original transaction using editingId.
// 7. Update its description, amount, type, category and date.
// 8. Keep the original transaction ID.
// 9. Call displayDashboard().
// 10. Call displayCategories().
// 11. Call displayTransactions().
// 12. Call saveData().
// 13. Reset the form and editingId.
// 14. Restore the Add Transaction heading and button.
// 15. Hide the Cancel Edit button.
// 16. Display confirmation if saving succeeds.

// When Cancel Edit is clicked:

// 1. Reset the transaction form.
// 2. Set editingId back to null.
// 3. Restore the original heading and submit button.
// 4. Hide the Cancel Edit button.
// 5. Clear any previous form feedback.
// 6. Leave the original transaction unchanged.


// ========================================
// 11. F5 - DELETE TRANSACTION
// ========================================

// Create a deleteTransaction() function.

// 1. Receive the ID of the selected transaction.
// 2. Ask the user to confirm the deletion using confirm().
// 3. If the user cancels, stop without changing anything.
// 4. If confirmed, use filter() to remove the matching ID.
// 5. If the deleted transaction was being edited,
//    cancel edit mode.
// 6. Call displayDashboard().
// 7. Call displayCategories().
// 8. Call displayTransactions().
// 9. Call saveData().
// 10. Display confirmation if saving succeeds.
// 11. Return keyboard focus to an appropriate control.


// ========================================
// 12. LOCAL STORAGE
// ========================================

// Create a saveData() function.

// 1. Create an object containing monthlyBudget
//    and the transactions array.
// 2. Convert the object into JSON using JSON.stringify().
// 3. Save the JSON using localStorage.setItem().
// 4. Use "studentWalletData" as the storage key.
// 5. Handle storage errors and inform the user if data
//    could not be saved.

// Create a loadData() function.

// 1. Use localStorage.getItem() to retrieve saved data.
// 2. Check whether saved data exists.
// 3. If it exists, convert it using JSON.parse().
// 4. Check that the saved budget is a valid number.
// 5. Check that transactions is a valid array.
// 6. Validate the saved transaction objects.
// 7. Restore the budget and valid transactions.
// 8. If saved data is missing or invalid,
//    use the default empty application state.
// 9. Handle JSON parsing and Local Storage errors.


// ========================================
// 13. RESET APPLICATION
// ========================================

// Create a resetApp() function.

// 1. Ask the user to confirm using confirm().
// 2. Explain that all saved budget and transaction data
//    will be removed.
// 3. If the user cancels, stop.
// 4. Remove "studentWalletData" using
//    localStorage.removeItem().
// 5. If removal fails, display an error and stop.
// 6. Set monthlyBudget back to 0.
// 7. Set transactions back to an empty array.
// 8. Set editingId back to null.
// 9. Reset both forms.
// 10. Restore the Add Transaction heading and button.
// 11. Hide previous feedback and editing controls.
// 12. Call displayDashboard().
// 13. Call displayCategories().
// 14. Call displayTransactions().
// 15. Display a reset confirmation.
// 16. Verify that refreshing the page keeps the app empty.

// Only remove StudentWallet data.
// Do not use localStorage.clear() because it could
// remove unrelated saved information.


// ========================================
// 14. INTERFACE FEEDBACK
// ========================================

// Use the hidden property to show or hide feedback messages.

// Success state:
// Display confirmation after a successful action.

// Error state:
// Display a clear explanation of invalid input or storage errors.
// Add aria-invalid to invalid form controls.
// Remove aria-invalid after the input is corrected.

// Empty state:
// Display the empty transaction and category messages
// when no relevant data exists.

// Budget warning:
// Display a warning when monthly expenses exceed the budget.

// Loading state:
// Not required because StudentWallet does not use an API.
// All data is entered by the user and stored locally.


// ========================================
// 15. FINAL IMPLEMENTATION
// ========================================

// Once all functions are implemented, call initializeApp().

// Test each feature individually before moving to the next.
// Check the browser console for JavaScript errors.
// Test Local Storage by refreshing the page.
// Test the application on narrow and wide screens.

// End of Milestone 3 implementation plan.
# StudentWallet – Final Testing Record

**Developer:** Amon Euteneier  
**Course:** MTM6302 – Web Development with JavaScript  
**Date:** December 14, 2026  
**Browser:** Google Chrome  
**Testing Environment:** VS Code Live Server

## 1. Functional Testing

| ID | Starting Conditions | Action | Expected Result | Actual Result | Outcome |
|---|---|---|---|---|---|
| T01 | No saved data | Open application | Empty dashboard with zero balances | Empty dashboard displayed | Pass |
| T02 | Empty application | Set budget to $1,200 | Monthly budget updates | Budget updated correctly | Pass |
| T03 | Budget saved | Add $1,500 income | Income added to history | Income displayed correctly | Pass |
| T04 | Income recorded | Add $550 in expenses | Expenses added to history | Expenses displayed correctly | Pass |
| T05 | Multiple expenses recorded | Inspect category breakdown | Correct category totals | Category totals and progress bars displayed correctly | Pass |
| T06 | Income and expenses recorded | Inspect financial overview | Income $1,500, expenses $550, balance $950 and remaining budget $650 | Financial totals calculated correctly | Pass |
| T07 | Multiple transactions | Inspect transaction history | Transactions sorted newest to oldest | Correct date order displayed | Pass |
| T08 | Existing transaction | Edit transaction amount | Transaction and totals update | Confirm during final testing | To verify |
| T09 | Existing transaction | Confirm deletion | Transaction removed and totals updated | Confirm during final testing | To verify |
| T10 | Existing transaction | Cancel deletion | Transaction remains unchanged | Confirm during final testing | To verify |
| T11 | Existing budget | Enter negative budget | Error displayed and previous budget retained | Confirm during final testing | To verify |
| T12 | Empty transaction form | Submit form | Error displayed and no transaction added | Confirm during final testing | To verify |
| T13 | Transaction form | Enter zero or negative amount | Invalid amount rejected | Confirm during final testing | To verify |
| T14 | Existing transaction | Submit invalid edit | Original transaction remains unchanged | Confirm during final testing | To verify |
| T15 | Expenses recorded | Set budget below expenses | Overspending warning displayed | Confirm during final testing | To verify |
| T16 | Saved budget and transactions | Refresh browser | Saved data restored | Confirm during final testing | To verify |
| T17 | Saved application data | Cancel reset | Data remains unchanged | Confirm during final testing | To verify |
| T18 | Saved application data | Confirm reset | Budget and transactions cleared | Confirm during final testing | To verify |
| T19 | Application reset | Refresh browser | Application remains empty | Confirm during final testing | To verify |
| T20 | Multiple transactions | Add transactions repeatedly | Accurate totals without unintended duplicate entries | Multiple transactions displayed correctly | Pass |
| T21 | Transaction form | Enter more than two decimal places | Invalid amount rejected | Confirm during final testing | To verify |

## 2. Responsive and Accessibility Testing

| ID | Starting Conditions | Action | Expected Result | Actual Result | Outcome |
|---|---|---|---|---|---|
| T22 | Website open | Inspect narrow layout | Content stacks vertically | Stacked layout displayed correctly | Pass |
| T23 | Website open | Test at 375px | No horizontal scrolling | Confirm during final testing | To verify |
| T24 | Website open | Test at 768px | Readable tablet layout | Confirm during final testing | To verify |
| T25 | Website open | Test at 1440px | Side-by-side desktop layout | Confirm during final testing | To verify |
| T26 | Website open | Navigate using Tab | Visible keyboard focus | Confirm during final testing | To verify |
| T27 | Forms displayed | Inspect form labels | Inputs have meaningful labels | Labels included in interface | Pass |
| T28 | Application running | Inspect browser console | No unexpected JavaScript errors | Confirm during final testing | To verify |

## 3. Published Website Testing

| ID | Starting Conditions | Action | Expected Result | Actual Result | Outcome |
|---|---|---|---|---|---|
| T29 | Final version published | Open GitHub Pages URL | Website and linked files load | Awaiting final deployment | Pending |
| T30 | Published application | Add budget and transactions | Financial information updates correctly | Awaiting final deployment | Pending |
| T31 | Published application with saved data | Refresh browser | Saved information restored | Awaiting final deployment | Pending |
| T32 | Published application | Confirm reset | Saved application data cleared | Awaiting final deployment | Pending |
| T33 | Published application | Inspect narrow and wide layouts | Responsive layout displays correctly | Awaiting final deployment | Pending |

## 4. Changes During Final Development

The JavaScript pseudocode from Milestone 3 was replaced with functional JavaScript.

The representative transactions were removed from the displayed interface during application startup. The application now displays information entered by the user or restored from Local Storage.

Named functions were implemented to handle validation, financial calculations, transaction management, DOM updates and data storage.

Additional CSS was added to make negative financial values easier to identify.

## 5. Known Limitations

- Data is stored locally in the user's browser.
- Data is not synchronized between devices or browsers.
- Financial totals are calculated using transactions from the current calendar month.
- The application does not include bank connections, accounts or online payments.
- No external API is required.

These limitations are consistent with the planned project scope.

## 6. Final Development Status

All five required core features have been implemented:

- F1 – Monthly Budget
- F2 – Income and Expenses
- F3 – Expense Categories
- F4 – Financial Overview
- F5 – Transaction History

Local Storage, reset functionality, input validation and interface feedback have also been implemented.

The application uses all seven required JavaScript concepts. Local testing has demonstrated that the application displays transactions and calculates expense categories correctly.

The remaining tasks are to confirm outstanding acceptance tests, publish the final version to GitHub Pages and verify the published application before submission.
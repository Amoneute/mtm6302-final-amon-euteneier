# StudentWallet – Final Testing Record

**Developer:** Amon Euteneier  
**Course:** MTM6302 – Web Development with JavaScript  
**Date:** December 14, 2026  
**Browser:** Google Chrome  
**Testing Environment:** VS Code Live Server and GitHub Pages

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
| T08 | Existing transaction | Edit transaction amount | Transaction and totals update | Transaction and financial totals updated | Pass |
| T09 | Existing transaction | Confirm deletion | Transaction removed and totals updated | Transaction removed and totals recalculated |
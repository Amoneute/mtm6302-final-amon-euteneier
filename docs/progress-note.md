# Milestone 3 – Progress Note

**Project:** StudentWallet – Student Budget Tracker  
**Developer:** Amon Euteneier  
**Client:** Katok Mujing  
**Course:** MTM6302 – Web Development with JavaScript  
**Date:** December 3, 2026

## 1. Completed Interface Work

The HTML and CSS interface for StudentWallet has been completed. The website follows the main structure and features planned in Milestone 2.

The completed interface includes:

- Monthly budget form.
- Income and expense transaction form.
- Eight expense categories.
- Financial overview with five summary cards.
- Expense breakdown with progress bars.
- Transaction history with edit and delete buttons.
- Reset all data button.
- Empty, success and error feedback messages.
- Overspending warning.
- Responsive mobile, tablet and desktop layouts.
- Accessible form labels and keyboard focus styles.

The website currently displays sample data to demonstrate how the finished application will look. JavaScript functionality has not been implemented yet.

## 2. Changes From the Original Plan

The main features and layout from the Milestone 2 wireframes have been kept.

I made some small changes to the spacing, typography and card layouts to improve readability. I used a light background, white cards and green accents to follow the client's original design requirements.

The financial overview uses two columns on mobile, three columns on tablet and five columns on desktop. The forms and results are displayed side by side on desktop and stacked on smaller screens.

No major changes were made to the project scope.

## 3. JavaScript Implementation Plan

The linked JavaScript file contains detailed pseudocode for all required features.

The remaining tasks will be completed in this order:

1. Create application variables, objects and arrays.
2. Select the required DOM elements.
3. Implement Local Storage saving and loading.
4. Implement monthly budget validation.
5. Implement adding income and expense transactions.
6. Calculate and display financial totals.
7. Calculate and display expense categories.
8. Display the transaction history.
9. Implement editing and deleting transactions.
10. Implement reset functionality.
11. Connect success, error and empty states.
12. Test all interactions and fix any issues.

An external API is not required because all information is entered by the user.

## 4. Interface States

The HTML and CSS include prepared styles and messages for different application states.

The following screenshots demonstrate the planned interface:

- [Normal desktop layout](screenshots/normal-desktop.png)
- [Normal mobile layout](screenshots/normal-mobile.png)
- [Empty state](screenshots/empty-state.png)
- [Success state](screenshots/success-state.png)
- [Error state](screenshots/error-state.png)
- [Overspending state](screenshots/overspending-state.png)

The alternate states are manually displayed using browser Developer Tools. They demonstrate the appearance of the interface rather than completed JavaScript functionality.

The normal published prototype displays representative financial data.

## 5. Testing and Inspection

The website has been opened using a local development server. The HTML and CSS display correctly based on my local inspection.

The following checks are part of the prototype inspection:

- Mobile layout at 375px.
- Tablet layout at 768px.
- Desktop layout at 1440px.
- Horizontal scrolling.
- Form labels and input controls.
- Keyboard navigation and visible focus.
- Browser console errors.
- Published website and linked files.

The published website will be checked
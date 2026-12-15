# Client Communication Log

Project: StudentWallet — Student Budget Tracker
Developer: Amon Euteneier
Client: Katok

## Contact 1: Introduction and confirmation

- **Date and time:** November 26, 2026, 7:40 a.m.
- **Method:** Brightspace email
- **Question/message:** Introduced myself, confirmed my understanding of the brief, and asked the questions below.
- **Response:** None as of November 26, 2026 at [time].

### Questions asked

1. **Monthly totals:** Should the dashboard total all transactions, or only the current calendar month?
2. **History order:** Should the history show newest transactions first?
3. **No budget set:** If no budget has been saved, should the dashboard show "No budget set" instead of a negative remaining budget when expenses exist?
4. **Income category:** If a transaction is changed to Income, can its category be set to Other automatically?

## Deadlines

- **24-hour clarification window ends:** November 27, 2026, 7:40 a.m.
- **48-hour instructor notification deadline:** November 28, 2026, 7:40 a.m., if there has been no response at all.

## Decisions and assumptions

The five required features (F1–F5) remain unchanged. Optional features will only be considered after all required functionality is complete and tested.

| ID | Decision | Reason | Status |
|----|----------|--------|--------|
| D1 | Include all transactions in all dashboard totals | Matches the client's worked example; month filtering is optional | Pending client confirmation |
| D2 | Show newest transactions first | Latest activity is easiest to find | Pending client confirmation |
| D3 | Income uses the category Other | Stated in the brief | Confirmed by brief |
| D4 | Save data in Local Storage under `studentWalletData` | Brief requires same-browser persistence and no sync | Developer decision |
| D5 | A budget of $0 means "not set" | Avoids a misleading "over budget" message | Pending client confirmation |

If there is no response by November 27, 2026 at 7:40 a.m., I will proceed with D1, D2 and D5 as documented and update this log.

## Instructor notification

If there is no response at all by November 28, 2026 at 7:40 a.m., I will contact the instructor with this log and the outstanding questions.

## Follow-up log

## December 3, 2026 – Milestone 3 Progress Update

**From:** Amon Euteneier  
**To:** Katok Mujing

**Purpose:** Provide an update on the development of StudentWallet.

**Discussion:** Shared the progress of the completed HTML and CSS interface and the planned JavaScript functionality. Requested feedback on current-month financial calculations and newest-first transaction history.

**Status:** Awaiting client feedback.

**Next action:** Share the published GitHub Pages prototype and record any feedback received.

## December 14, 2026 – Final Project Update

**From:** Amon Euteneier  
**To:** Katok Mujing

**Purpose:** Share the completed StudentWallet application and request final client feedback.

**Development Progress:** All five required features have been implemented using HTML, CSS and vanilla JavaScript. Local Storage, input validation, financial calculations and reset functionality have also been implemented.

**Development Decisions:**

- Financial totals are calculated using transactions from the current calendar month.
- Transaction history is sorted from newest to oldest.
- Data is stored locally in the user's browser.
- No optional features were added to avoid expanding the original project scope.

**Client Testing:** The client was invited to test the completed application and provide feedback.

**Status:** Awaiting client feedback.

**Next Action:** Record any feedback received and address relevant issues within the original project scope.

## December 14, 2026 – Instructor Notification

**From:** Amon Euteneier  
**To:** Course Instructor

**Reason:** No response received from the assigned client, Katok.

**Action Taken:** I emailed my instructor explaining that I had contacted my client but had not received a response. I explained that I continued developing StudentWallet based on the original client brief and documented my development decisions.

**Development Status:** All five required features have been implemented. Final testing and documentation are being completed.

**Client Feedback:** No feedback or approval has been received.

**Resolution:** Continue with the original project scope and complete independent acceptance testing.

**Status:** Instructor notified. Awaiting response.
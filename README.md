# MedScript – Playwright Automation Testing

## 1. Project Overview

MedScript is a simple medical-themed login application developed to practise manual testing and automation testing using Playwright.

The project focuses on validating login functionality through manual test cases and automated browser testing.

## 2. Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Playwright
- Microsoft Edge

## 3. Application Features

- User login interface
- Email and password input fields
- Valid login verification
- Invalid login error message
- Empty field validation
- Email format validation

## 4. Manual Testing

Manual testing was performed by interacting with the application through the browser.

| Test ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| TC01 | Open login page | Login page should load | PASS |
| TC02 | Enter valid credentials | Login successful | PASS |
| TC03 | Enter invalid credentials | Error message displayed | PASS |
| TC04 | Submit empty fields | Required field validation | PASS |
| TC05 | Enter invalid email format | Email validation displayed | PASS |

## 5. Automation Testing Using Playwright

Playwright was used to automate the login application test cases using Microsoft Edge.

### Automated Test Cases

1. Verify login page loading.
2. Verify login using valid credentials.
3. Verify login using invalid credentials.
4. Verify empty field validation.
5. Verify invalid email format.

## 6. Test Execution

Install dependencies:

```bash
npm install
```

Run Playwright tests:

```bash
npx playwright test
```

View HTML report:

```bash
npx playwright show-report
```

## 7. Test Execution Summary

| Description | Result |
|---|---|
| Total Test Cases | 5 |
| Passed | 5 |
| Failed | 0 |
| Execution Time | 2.9 seconds |
| Browser | Microsoft Edge |

## 8. Screenshots

The screenshots folder contains evidence of manual and automation testing.

- Manual login page
- Successful login
- Invalid login
- Playwright terminal results
- Playwright HTML report

## 9. Conclusion

The MedScript login application was tested manually and through Playwright automation.

All five automated test cases passed successfully. This project provided practical experience in writing test scripts, validating application functionality, identifying errors and generating test reports.

**Project Type:** Mini Project – Software Testing

**Testing Approach:** Manual Testing and Automation Testing
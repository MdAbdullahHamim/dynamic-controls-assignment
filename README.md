
# Selenium Dynamic Controls Assignment

## Project Overview
This project automates two test cases on the Dynamic Controls page using JavaScript, Selenium WebDriver, Mocha, and Page Object Model (POM).

Website:
https://the-internet.herokuapp.com/dynamic_controls

## Technologies Used
- JavaScript
- Selenium WebDriver
- Mocha
- Node.js
- Page Object Model (POM)

## Test Cases

### Test 1: Remove the Checkbox
- Click the Remove button.
- Verify the message "It's gone!" appears.
- Verify the checkbox is no longer present.

### Test 2: Enable the Text Field
- Verify the text field is initially disabled.
- Click the Enable button.
- Wait until the text field becomes enabled.
- Enter My Name.
- Verify the entered name.
- Verify the message "It's enabled!" appears.

## Automation Requirements
- XPath locators
- Explicit waits
- No driver.sleep()
- Fresh browser for each test

## How to Run

Install dependencies:

npm install

Run tests:

npm test

## Test Execution Screenshot

![Test Results](screenshots/test-results.png)

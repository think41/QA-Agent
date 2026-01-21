# Excel Test Case Template

This document describes the format for Excel test case files that can be uploaded to the QA Agent.

## File Format

- **File Type**: Excel (.xlsx or .xls)
- **Sheet**: First sheet will be used
- **Header Row**: Optional (will be skipped if first row contains "test" in first column)

## Column Structure

| Column | Name | Description | Example |
|--------|------|-------------|---------|
| A | Test ID | Unique identifier for the test case | TC-001 |
| B | Description | Brief description of what the test does | Login with valid credentials |
| C | Action | Action to perform | click, fill, navigate, submit, wait, verify |
| D | Target | Element selector, field name, route, etc. | username, /next, View Dashboard |
| E | Value | Value for fill/type actions (optional) | testuser |
| F | Expected Result | What should happen (for verification) | Login successful |

## Supported Actions

### 1. `click` or `clickelement`
Clicks a button or element.

**Target Examples:**
- Button text: `"View Dashboard"`
- CSS selector: `"#submit-btn"`, `".btn-primary"`
- Data attribute: `"data-copilot-action=submit"`

**Example:**
```
TC-001 | Click View Dashboard | click | View Dashboard | | Button clicked successfully
```

### 2. `fill` or `fillfield` or `type`
Fills a form field with a value.

**Target Examples:**
- Field name: `"username"`
- Field ID: `"password"`
- Label text: `"Email Address"`

**Example:**
```
TC-002 | Fill username field | fill | username | testuser | Field filled
```

### 3. `navigate` or `goto`
Navigates to a route.

**Target Examples:**
- Route path: `"/"`, `"/next"`, `"/dashboard"`

**Example:**
```
TC-003 | Navigate to dashboard | navigate | /next | | Navigated successfully
```

### 4. `submit` or `submitform`
Submits a form.

**Target Examples:**
- Form selector: `"form"`, `"#login-form"`
- Leave empty to submit first form on page

**Example:**
```
TC-004 | Submit login form | submit | form | | Form submitted
```

### 5. `wait` or `sleep`
Waits for a specified time (in milliseconds).

**Value:** Number of milliseconds to wait

**Example:**
```
TC-005 | Wait 2 seconds | wait | | 2000 | Waited successfully
```

### 6. `verify` or `assert`
Verifies that an element contains expected text/value.

**Target:** Element selector
**Value:** Expected text/value

**Example:**
```
TC-006 | Verify login success | verify | .message | Login successful | Verification passed
```

## Complete Example

Here's a complete test suite example:

| Test ID | Description | Action | Target | Value | Expected Result |
|---------|-------------|--------|--------|-------|-----------------|
| TC-001 | Navigate to home | navigate | / | | On home page |
| TC-002 | Fill username | fill | username | testuser | Username filled |
| TC-003 | Fill password | fill | password | testpass | Password filled |
| TC-004 | Submit form | submit | form | | Form submitted |
| TC-005 | Wait for response | wait | | 2000 | Waited 2 seconds |
| TC-006 | Verify success message | verify | .message | Login successful | Success message displayed |
| TC-007 | Click View Dashboard | click | View Dashboard | | Dashboard page opened |

## Tips

1. **Test IDs**: Use consistent naming (e.g., TC-001, TC-002)
2. **Descriptions**: Be clear about what each test does
3. **Targets**: Use the most reliable selector (name > id > text)
4. **Wait Actions**: Add wait actions after navigation or form submission to allow page to load
5. **Verification**: Always verify expected results when possible

## Creating Your Excel File

1. Open Excel or Google Sheets
2. Create columns: Test ID, Description, Action, Target, Value, Expected Result
3. Fill in your test cases
4. Save as .xlsx format
5. Upload to QA Agent chatbot

## Notes

- The AI will automatically parse your Excel file
- Test cases are executed sequentially
- Results are shown after execution completes
- You can view detailed results for each test case




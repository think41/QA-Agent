# Using Test Case Excel Files

## Quick Start

1. **Sample Test File**: A sample test case file (`sample_test_cases.xlsx`) has been created in the project root.

2. **Upload to Chatbot**:
   - Open the QA Agent application
   - Click the chatbot sidebar icon
   - Say: "Upload test file" or "I want to upload a test case file"
   - The chatbot will prompt you to upload the Excel file

3. **Execute Tests**:
   - After uploading, say: "Execute the test cases" or "Run the tests"
   - The chatbot will automatically execute all test cases sequentially

4. **View Results**:
   - Say: "Show test results" or "View test results"
   - You'll see a summary with passed/failed/error counts

## Sample Test File Contents

The `sample_test_cases.xlsx` file includes:

- **14 test cases** covering:
  - Navigation between pages
  - Form field filling (username, password)
  - Form submission
  - Button clicking
  - Element verification
  - Wait/delay actions

## Creating Your Own Test File

### Option 1: Use the Script

```bash
npm run create-sample-tests
```

This will regenerate the sample file.

### Option 2: Create Manually

1. Open Excel or Google Sheets
2. Create columns: Test ID, Description, Action, Target, Value, Expected Result
3. Add your test cases following the format in `TEST_CASE_TEMPLATE.md`
4. Save as `.xlsx` format

## Test File Format

| Test ID | Description | Action | Target | Value | Expected Result |
|---------|-------------|--------|--------|-------|-----------------|
| TC-001 | Navigate to home | navigate | / | | On home page |
| TC-002 | Fill username | fill | username | testuser | Username filled |

## Supported Actions

- `click` / `clickelement` - Click buttons/elements
- `fill` / `fillfield` / `type` - Fill form fields
- `navigate` / `goto` - Navigate to routes
- `submit` / `submitform` - Submit forms
- `wait` / `sleep` - Wait (value in milliseconds)
- `verify` / `assert` - Verify element content

## Example Usage Flow

1. **Upload**: "Upload the sample_test_cases.xlsx file"
2. **Review**: "Show me the test cases"
3. **Execute**: "Execute all test cases"
4. **Results**: "What are the test results?"

## Tips

- Test cases execute sequentially
- Add `wait` actions after navigation/submission to allow page loads
- Use clear, descriptive test IDs
- Verify expected results when possible
- The chatbot can help you create test cases if you ask!

## Troubleshooting

**File not uploading?**
- Make sure it's a `.xlsx` or `.xls` file
- Check that the file isn't corrupted

**Tests not executing?**
- Verify the action names are correct (see supported actions above)
- Check that target selectors match elements on the page
- Ensure the app is running and accessible

**Need help?**
- Ask the chatbot: "How do I create test cases?"
- Check `TEST_CASE_TEMPLATE.md` for detailed format information




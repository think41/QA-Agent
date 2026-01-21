# CopilotKit Testing Guide

This guide explains how to test and simulate CopilotKit functionality in your application.

## Testing Methods

### 1. **Manual Testing via Chatbot**

The easiest way to test CopilotKit is through the sidebar chatbot:

1. **Start the application:**
   ```bash
   npm run server  # Terminal 1 - Backend
   npm run dev     # Terminal 2 - Frontend
   ```

2. **Open the chatbot** (click the sidebar icon on the right)

3. **Test form filling:**
   - Ask: "Fill in the login form with username 'testuser' and password 'testpass'"
   - Ask: "Submit the login form"
   - Ask: "What fields are in the login form?"

4. **Test navigation:**
   - Ask: "Navigate to the dashboard page"
   - Ask: "Go back to the home page"

5. **Test content understanding:**
   - Ask: "What buttons are on this page?"
   - Ask: "What is this page about?"

### 2. **Programmatic Testing**

You can test CopilotKit actions programmatically:

```javascript
// Example: Test form filling action
import { useCopilotAction } from '@copilotkit/react-core'

// In your test component
const { executeAction } = useCopilotAction({
  name: "fillLoginForm",
  // ... handler
})

// Test it
executeAction({ username: "testuser", password: "testpass" })
```

### 3. **Browser Console Testing**

You can interact with CopilotKit from the browser console:

```javascript
// Access CopilotKit context (if exposed)
// Note: This depends on CopilotKit's internal API
```

### 4. **Unit Testing with Mock**

Create test utilities:

```javascript
// tests/copilotkit-mock.js
export const mockCopilotKit = {
  readable: [],
  actions: [],
  addReadable: (data) => mockCopilotKit.readable.push(data),
  addAction: (action) => mockCopilotKit.actions.push(action)
}
```

## Common Test Scenarios

### Test 1: Form Field Filling
**Goal:** Verify CopilotKit can fill form fields

**Steps:**
1. Open chatbot
2. Say: "Fill username with 'john' and password with 'secret123'"
3. Verify fields are filled

**Expected:** Form fields update correctly

### Test 2: Form Submission
**Goal:** Verify CopilotKit can submit forms

**Steps:**
1. Fill form manually or via chatbot
2. Ask chatbot: "Submit the login form"
3. Verify form submits

**Expected:** Form submits and shows success message

### Test 3: Navigation
**Goal:** Verify CopilotKit understands navigation

**Steps:**
1. Ask: "Go to the dashboard"
2. Verify page changes

**Expected:** Navigation works correctly

### Test 4: Content Reading
**Goal:** Verify CopilotKit can read page content

**Steps:**
1. Ask: "What buttons are on this page?"
2. Verify chatbot lists buttons

**Expected:** Chatbot accurately describes page content

## Debugging Tips

### Check CopilotKit State

Add logging to see what CopilotKit sees:

```javascript
useCopilotReadable({
  description: "Login form",
  value: {
    // Add console.log here to debug
    fields: formData
  }
})
```

### Verify API Connection

Check browser Network tab:
- Look for requests to `/api/copilotkit`
- Verify responses are successful
- Check for CORS errors

### Check Server Logs

Monitor server console for:
- Request logs
- Error messages
- Adapter initialization

## Troubleshooting

### Error: "Cannot perform the operation at a path that does not exist"

**Cause:** State structure doesn't match what CopilotKit expects

**Fix:** Ensure `useCopilotReadable` value includes current field values:
```javascript
value: {
  fields: [
    { name: "username", value: formData.username }, // Include value!
    { name: "password", value: formData.password }
  ]
}
```

### Error: "Action not found"

**Cause:** Action not properly registered

**Fix:** Ensure `useCopilotAction` is called in component that's inside `CopilotKit` provider

### Chatbot Not Responding

**Check:**
1. Backend server is running
2. API key is set correctly
3. Network requests are successful
4. No CORS errors

## Example Test Commands

Try these in the chatbot:

- "Fill the login form"
- "What can I do on this page?"
- "Navigate to dashboard"
- "Submit the form"
- "What fields are in the login form?"
- "Help me log in"

## Automated Testing

For automated tests, you can:

1. **Mock CopilotKit hooks:**
```javascript
jest.mock('@copilotkit/react-core', () => ({
  useCopilotReadable: jest.fn(),
  useCopilotAction: jest.fn()
}))
```

2. **Test form interactions:**
```javascript
test('form fills correctly', () => {
  const { getByLabelText } = render(<LoginForm />)
  // Test form filling logic
})
```

3. **Test CopilotKit actions:**
```javascript
test('fillLoginForm action works', () => {
  // Mock action handler
  // Call action
  // Verify form state
})
```




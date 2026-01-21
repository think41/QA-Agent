# CopilotKit Setup Guide - Zero Configuration Approach

This guide shows how to set up CopilotKit in your large codebase with **ZERO changes** to existing components.

## 🎯 The Problem

You have a large codebase with 1000+ buttons, forms, and interactions. You don't want to:
- Add `useCopilotAction` to every component
- Modify existing code
- Create refs and contexts everywhere

## ✅ The Solution

**ONE import, ONE hook call** - that's it! CopilotKit automatically works with ALL your existing components.

## 📦 Setup (3 Steps)

### Step 1: Import the global config in your App.jsx

```jsx
import { useGlobalCopilotConfig } from './copilotkit/config'

function AppContentWithCopilot() {
  // This ONE line configures everything!
  useGlobalCopilotConfig()
  
  return (
    <div className="app">
      <CopilotSidebar />
      {/* Your existing routes/components - NO CHANGES NEEDED */}
    </div>
  )
}
```

### Step 2: Wrap your app with CopilotKit provider

```jsx
function App() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit">
      <Router>
        <AppContentWithCopilot />
      </Router>
    </CopilotKit>
  )
}
```

### Step 3: That's it! 🎉

**No changes needed to your existing components!**

## 🚀 How It Works

The global config provides **universal actions** that work with ANY element:

1. **`clickElement`** - Clicks any button/element by:
   - CSS selector: `"#my-button"`, `".btn-primary"`
   - Data attribute: `data-copilot-action="submit"`
   - Text content: `"View Dashboard"`
   - Description: `"the submit button"`

2. **`fillFormField`** - Fills any form field by:
   - Field name: `"username"`
   - Label text: `"Email Address"`
   - ID: `"password"`
   - CSS selector: `"input[name='email']"`

3. **`submitForm`** - Submits any form by:
   - Form selector or ID
   - Or automatically finds first form on page

4. **`navigate`** - Navigates to any route

5. **`interactWithElement`** - Universal interaction (click, type, select, focus)

## 💡 Usage Examples

### Example 1: Click any button

**Your existing code (NO CHANGES):**
```jsx
<button onClick={() => navigate('/dashboard')}>
  View Dashboard
</button>
```

**AI can interact with it automatically:**
- "Click the View Dashboard button"
- "Click the button that says View Dashboard"
- "Click button with text 'View Dashboard'"

### Example 2: Fill any form

**Your existing code (NO CHANGES):**
```jsx
<input name="username" type="text" />
<input name="password" type="password" />
```

**AI can interact with it automatically:**
- "Fill username with 'john'"
- "Fill the password field with 'secret123'"
- "Fill username field with test@example.com"

### Example 3: Submit any form

**Your existing code (NO CHANGES):**
```jsx
<form onSubmit={handleSubmit}>
  {/* form fields */}
</form>
```

**AI can interact with it automatically:**
- "Submit the form"
- "Submit the login form"
- "Click submit"

## 🎨 Optional: Add data attributes for better AI understanding

You can optionally add `data-copilot-action` attributes to make elements easier to find:

```jsx
<button 
  data-copilot-action="view-dashboard"
  onClick={() => navigate('/dashboard')}
>
  View Dashboard
</button>
```

But this is **completely optional** - the AI can find elements by text, class, ID, etc.

## 📝 What You DON'T Need

❌ No `useCopilotAction` in components  
❌ No refs or contexts  
❌ No modifications to existing components  
❌ No per-button/field configuration  
❌ No complex setup

## ✨ What You DO Need

✅ Import `useGlobalCopilotConfig` once  
✅ Call it once in your app root  
✅ That's it!

## 🔧 Customization

Want to customize the actions? Edit `src/copilotkit/config.js`:

```javascript
export function useGlobalCopilotConfig() {
  // Add your custom actions here
  useCopilotAction({
    name: "myCustomAction",
    // ...
  })
}
```

## 🎯 Benefits

1. **Zero code changes** to existing components
2. **Works with 1000+ buttons** automatically
3. **Works with all forms** automatically
4. **Works with all navigation** automatically
5. **Easy to maintain** - one file to configure
6. **Scalable** - add new components without CopilotKit changes

## 📚 File Structure

```
src/
├── copilotkit/
│   └── config.js          # ONE file with all CopilotKit config
├── App.jsx                 # Import useGlobalCopilotConfig here
└── components/             # Your existing components - NO CHANGES!
    ├── LoginForm.jsx
    ├── Dashboard.jsx
    └── ...
```

## 🚀 Ready to Use

Your existing codebase works immediately. Just:
1. Import the config
2. Call the hook
3. Done!

No need to touch any of your 1000 buttons! 🎉




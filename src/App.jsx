import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import { CopilotKit } from '@copilotkit/react-core'
import { CopilotSidebar } from '@copilotkit/react-ui'
import '@copilotkit/react-ui/styles.css'
import { useGlobalCopilotConfig } from './copilotkit/config'
import LoginForm from './components/LoginForm'
import NextPage from './components/NextPage'
import FileUploadButton from './components/FileUploadButton'
import './App.css'

// Check if CopilotKit should be enabled (only in QA environment)
// Vite requires VITE_ prefix for environment variables
const isCopilotEnabled = import.meta.env.VITE_DEPLOYED_ENV === 'qa'

// App-level CopilotKit integration - ONE import handles everything!
function AppContentWithCopilot() {
  // This ONE hook configures ALL CopilotKit functionality
  // No need to add useCopilotAction everywhere - it's all here!
  useGlobalCopilotConfig()

  return (
    <div className="app">
      <CopilotSidebar
        instructions="You are a QA testing assistant for the QA Agent application. You can help users:
1. Upload Excel test files (.xlsx) containing test cases - Users can click the 'Upload Test File' button in the bottom right corner
2. Parse and review test cases from uploaded files
3. Execute test cases automatically
4. View test results and summaries
5. Navigate the app and interact with elements

IMPORTANT: Tell users to use the 'Upload Test File (.xlsx)' button in the bottom right corner of the screen to upload their Excel test files. Once uploaded, you can help them execute the tests.

When a user uploads a test file, parse it and show them the test cases. Then offer to execute them. Test cases should have columns: Test ID, Description, Action, Target, Value, Expected Result.

Supported actions: click, fill, navigate, submit, wait, verify."
        labels={{
          title: "QA Test Assistant",
          initial: "Hi! I'm your QA testing assistant. Upload an Excel test file (.xlsx) and I'll help you execute the test cases automatically!",
        }}
        defaultOpen={false}
      />
      <FileUploadButton />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/next" element={<NextPage />} />
      </Routes>
    </div>
  )
}

// App content without CopilotKit (for non-QA environments)
function AppContentWithoutCopilot() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/next" element={<NextPage />} />
      </Routes>
    </div>
  )
}

function App() {
  // Always wrap with CopilotKit provider to ensure hooks can always be called (React rules of hooks)
  // When disabled, CopilotKit provider exists but sidebar won't render and hooks won't do anything
  // We still provide a runtimeUrl so CopilotKit doesn't error, but it won't be used when disabled
  return (
    <CopilotKit runtimeUrl={import.meta.env.VITE_COPILOTKIT_URL || "/api/copilotkit"}>
      <Router>
        {isCopilotEnabled ? <AppContentWithCopilot /> : <AppContentWithoutCopilot />}
      </Router>
    </CopilotKit>
  )
}

function HomePage() {
  const navigate = useNavigate()
  
  // No CopilotKit hooks needed here! 
  // The global config in AppContentWithCopilot handles everything automatically
  // The AI can interact with all buttons and forms using DOM queries

  return (
    <div className="home-container">
      <div className="content-wrapper">
        <h1 className="app-title">Welcome to QA Agent</h1>
        
        <div className="info-buttons">
          <h2>Quick Access</h2>
          <p className="info-text">Click any button below to explore, no login required!</p>
          
          <div className="button-group">
            <button 
              className="info-button primary"
              onClick={() => navigate('/next')}
            >
              📊 View Dashboard
            </button>
            
            <button 
              className="info-button secondary"
              onClick={() => navigate('/next')}
            >
              📚 Learn More
            </button>
            
            <button 
              className="info-button accent"
              onClick={() => navigate('/next')}
            >
              🚀 Get Started
            </button>
            
            <button 
              className="info-button success"
              onClick={() => navigate('/next')}
            >
              ✨ Explore Features
            </button>
          </div>
        </div>

        <div className="login-section">
          <LoginForm />
        </div>
      </div>
    </div>
  )
}

export default App

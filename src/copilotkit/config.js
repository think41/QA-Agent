// Centralized CopilotKit configuration
// Import this once in your App.jsx and it handles everything automatically

import React from 'react'
import { useCopilotReadable, useCopilotAction } from '@copilotkit/react-core'
import { useNavigate, useLocation } from 'react-router-dom'
import { parseTestCasesFromExcel, executeTestSuite } from '../utils/testExecutor'

/**
 * Global CopilotKit Configuration
 * This single hook configures ALL CopilotKit functionality for your entire app
 * No need to add useCopilotAction everywhere - just import and use this!
 */
export function useGlobalCopilotConfig() {
  const navigate = useNavigate()
  const location = useLocation()

  // Make entire app state readable - AI can see everything
  useCopilotReadable({
    description: "Complete application state and structure",
    value: {
      currentRoute: location.pathname,
      currentPage: location.pathname === '/' ? 'home' : 'dashboard',
      timestamp: new Date().toISOString(),
      // Add any global app state here
    }
  })

  // Universal click handler - works for ANY button/element with data-copilot-action
  useCopilotAction({
    name: "clickElement",
    description: "Click any button or interactive element in the application. Use data-copilot-action attribute or describe the element.",
    parameters: [
      {
        name: "selector",
        type: "string",
        description: "CSS selector, data-copilot-action value, button text, or element description",
        required: true
      }
    ],
    handler: ({ selector }) => {
      // Try multiple methods to find and click the element
      let element = null

      // Method 1: data-copilot-action attribute
      element = document.querySelector(`[data-copilot-action="${selector}"]`)
      
      // Method 2: CSS selector
      if (!element) {
        try {
          element = document.querySelector(selector)
        } catch (e) {
          // Invalid selector, continue
        }
      }

      // Method 3: Find by text content
      if (!element) {
        const buttons = Array.from(document.querySelectorAll('button, a, [role="button"]'))
        element = buttons.find(btn => 
          btn.textContent?.toLowerCase().includes(selector.toLowerCase()) ||
          btn.getAttribute('aria-label')?.toLowerCase().includes(selector.toLowerCase())
        )
      }

      if (element) {
        element.click()
        return `Clicked element: ${selector}`
      }
      
      return `Could not find element: ${selector}`
    }
  })

  // Universal form fill handler - works for ANY form
  useCopilotAction({
    name: "fillFormField",
    description: "Fill any form field in the application by field name, label, or selector",
    parameters: [
      {
        name: "field",
        type: "string",
        description: "Field name, label text, id, or CSS selector",
        required: true
      },
      {
        name: "value",
        type: "string",
        description: "Value to fill in",
        required: true
      }
    ],
    handler: ({ field, value }) => {
      let input = null

      // Method 1: By name attribute
      input = document.querySelector(`input[name="${field}"], textarea[name="${field}"]`)
      
      // Method 2: By id
      if (!input) {
        input = document.getElementById(field)
      }

      // Method 3: By label text
      if (!input) {
        const labels = Array.from(document.querySelectorAll('label'))
        const label = labels.find(l => l.textContent?.toLowerCase().includes(field.toLowerCase()))
        if (label && label.htmlFor) {
          input = document.getElementById(label.htmlFor)
        }
      }

      // Method 4: CSS selector
      if (!input) {
        try {
          input = document.querySelector(field)
        } catch (e) {
          // Invalid selector
        }
      }

      if (input && (input.tagName === 'INPUT' || input.tagName === 'TEXTAREA' || input.tagName === 'SELECT')) {
        // Set value and trigger events
        input.value = value
        input.dispatchEvent(new Event('input', { bubbles: true }))
        input.dispatchEvent(new Event('change', { bubbles: true }))
        return `Filled ${field} with ${value}`
      }

      return `Could not find form field: ${field}`
    }
  })

  // Universal form submit handler
  useCopilotAction({
    name: "submitForm",
    description: "Submit any form in the application by form selector or description",
    parameters: [
      {
        name: "formSelector",
        type: "string",
        description: "Form selector, id, or description. Leave empty for first form on page",
        required: false
      }
    ],
    handler: ({ formSelector }) => {
      let form = null

      if (formSelector) {
        // Try to find by selector
        try {
          form = document.querySelector(formSelector)
        } catch (e) {
          // Invalid selector
        }

        // Try to find by id
        if (!form) {
          form = document.getElementById(formSelector)
        }
      } else {
        // Default to first form on page
        form = document.querySelector('form')
      }

      if (form && form.tagName === 'FORM') {
        form.requestSubmit()
        return `Submitted form: ${formSelector || 'first form on page'}`
      }

      return `Could not find form: ${formSelector || 'no form found'}`
    }
  })

  // Universal navigation handler
  useCopilotAction({
    name: "navigate",
    description: "Navigate to any route in the application",
    parameters: [
      {
        name: "route",
        type: "string",
        description: "Route path (e.g., '/', '/next', '/dashboard')",
        required: true
      }
    ],
    handler: ({ route }) => {
      navigate(route)
      return `Navigated to ${route}`
    }
  })

  // Universal element interaction handler
  useCopilotAction({
    name: "interactWithElement",
    description: "Interact with any element - click, type, select, etc. Works with any selector or description",
    parameters: [
      {
        name: "action",
        type: "string",
        description: "Action to perform: 'click', 'type', 'select', 'focus'",
        required: true
      },
      {
        name: "selector",
        type: "string",
        description: "Element selector, data attribute, text content, or description",
        required: true
      },
      {
        name: "value",
        type: "string",
        description: "Value for type/select actions",
        required: false
      }
    ],
    handler: ({ action, selector, value }) => {
      let element = null

      // Find element using multiple methods
      if (selector.startsWith('#') || selector.startsWith('.') || selector.includes('[')) {
        // CSS selector
        try {
          element = document.querySelector(selector)
        } catch (e) {
          return `Invalid selector: ${selector}`
        }
      } else if (selector.startsWith('data-')) {
        // Data attribute
        const [attr, val] = selector.split('=')
        element = document.querySelector(`[${attr}="${val}"]`)
      } else {
        // Try to find by text or other attributes
        const allElements = Array.from(document.querySelectorAll('*'))
        element = allElements.find(el => 
          el.textContent?.toLowerCase().includes(selector.toLowerCase()) ||
          el.getAttribute('aria-label')?.toLowerCase().includes(selector.toLowerCase()) ||
          el.id?.toLowerCase().includes(selector.toLowerCase())
        )
      }

      if (!element) {
        return `Could not find element: ${selector}`
      }

      // Perform action
      switch (action.toLowerCase()) {
        case 'click':
          element.click()
          return `Clicked ${selector}`
        case 'type':
          if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            element.value = value || ''
            element.dispatchEvent(new Event('input', { bubbles: true }))
            return `Typed "${value}" into ${selector}`
          }
          return `Element ${selector} is not typeable`
        case 'select':
          if (element.tagName === 'SELECT') {
            element.value = value || ''
            element.dispatchEvent(new Event('change', { bubbles: true }))
            return `Selected "${value}" in ${selector}`
          }
          return `Element ${selector} is not a select`
        case 'focus':
          element.focus()
          return `Focused ${selector}`
        default:
          return `Unknown action: ${action}`
      }
    }
  })

  // Test execution state
  const [testCases, setTestCases] = React.useState([])
  const [testResults, setTestResults] = React.useState([])
  const [isExecuting, setIsExecuting] = React.useState(false)

  // Make test execution state readable
  useCopilotReadable({
    description: "Test execution state and results",
    value: {
      hasTestCases: testCases.length > 0,
      testCaseCount: testCases.length,
      isExecuting: isExecuting,
      results: testResults,
      passed: testResults.filter(r => r.status === 'passed').length,
      failed: testResults.filter(r => r.status === 'failed').length,
      errors: testResults.filter(r => r.status === 'error').length
    }
  })

  // Upload and parse Excel test file - accepts file object directly
  useCopilotAction({
    name: "uploadTestFile",
    description: "Upload and parse an Excel file containing test cases. The Excel should have columns: Test ID, Description, Action, Target, Value, Expected Result. You can also tell the user to use the upload button in the bottom right corner.",
    parameters: [
      {
        name: "fileData",
        type: "string",
        description: "Base64 encoded file data or file path",
        required: false
      },
      {
        name: "fileName",
        type: "string",
        description: "Name of the file",
        required: false
      }
    ],
    handler: async ({ fileData, fileName }) => {
      // This will be called from the file upload component
      return {
        success: true,
        message: "File upload initiated. Please use the upload button in the bottom right corner of the screen."
      }
    }
  })

  // Function to handle file upload (called from FileUploadButton component)
  const handleFileUpload = React.useCallback(async (file) => {
    try {
      if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
        return { success: false, message: 'Please upload an Excel file (.xlsx or .xls)' }
      }

      const parsedTestCases = await parseTestCasesFromExcel(file)
      setTestCases(parsedTestCases)
      setTestResults([])
      
      return {
        success: true,
        message: `Successfully parsed ${parsedTestCases.length} test cases from ${file.name}`,
        testCases: parsedTestCases
      }
    } catch (error) {
      return {
        success: false,
        message: `Failed to parse test file: ${error.message}`
      }
    }
  }, [])

  // Expose handleFileUpload globally so FileUploadButton can use it
  React.useEffect(() => {
    window.copilotKitFileUpload = handleFileUpload
    return () => {
      delete window.copilotKitFileUpload
    }
  }, [handleFileUpload])

  // Execute all test cases
  useCopilotAction({
    name: "executeTestSuite",
    description: "Execute all uploaded test cases sequentially. Returns results for each test case.",
    parameters: [],
    handler: async () => {
      if (testCases.length === 0) {
        return { success: false, message: 'No test cases loaded. Please upload a test file first.' }
      }

      setIsExecuting(true)
      setTestResults([])

      try {
        const results = await executeTestSuite(testCases, (progress) => {
          // Update results as tests execute
          setTestResults(prev => [...prev, progress.testCase])
        })

        setIsExecuting(false)
        
        const passed = results.filter(r => r.status === 'passed').length
        const failed = results.filter(r => r.status === 'failed').length
        const errors = results.filter(r => r.status === 'error').length

        return {
          success: true,
          message: `Test execution completed: ${passed} passed, ${failed} failed, ${errors} errors`,
          results: results,
          summary: {
            total: results.length,
            passed,
            failed,
            errors
          }
        }
      } catch (error) {
        setIsExecuting(false)
        return {
          success: false,
          message: `Test execution failed: ${error.message}`
        }
      }
    }
  })

  // Execute a single test case by ID
  useCopilotAction({
    name: "executeTestCase",
    description: "Execute a specific test case by its ID",
    parameters: [
      {
        name: "testId",
        type: "string",
        description: "Test case ID to execute",
        required: true
      }
    ],
    handler: async ({ testId }) => {
      const testCase = testCases.find(tc => tc.id === testId || tc.id.toString() === testId)
      
      if (!testCase) {
        return { success: false, message: `Test case not found: ${testId}` }
      }

      const { executeTestCase } = await import('../utils/testExecutor')
      const result = await executeTestCase(testCase)
      
      // Update results
      setTestResults(prev => {
        const filtered = prev.filter(r => r.id !== testCase.id)
        return [...filtered, result]
      })

      return {
        success: result.status === 'passed',
        message: result.result || result.message,
        testCase: result
      }
    }
  })

  // View test results
  useCopilotAction({
    name: "viewTestResults",
    description: "View the results of executed test cases",
    parameters: [],
    handler: () => {
      if (testResults.length === 0) {
        return { message: 'No test results available. Execute test cases first.' }
      }

      const passed = testResults.filter(r => r.status === 'passed').length
      const failed = testResults.filter(r => r.status === 'failed').length
      const errors = testResults.filter(r => r.status === 'error').length

      return {
        summary: {
          total: testResults.length,
          passed,
          failed,
          errors
        },
        results: testResults
      }
    }
  })
}


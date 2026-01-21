// Test Case Executor - Executes test cases from Excel files
import * as XLSX from 'xlsx'

/**
 * Parse Excel file and extract test cases
 * Expected Excel format:
 * - Column A: Test Case ID
 * - Column B: Test Description
 * - Column C: Action (click, fill, navigate, submit, etc.)
 * - Column D: Target (element selector, field name, route, etc.)
 * - Column E: Value (for fill actions)
 * - Column F: Expected Result
 */
export function parseTestCasesFromExcel(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result)
        const workbook = XLSX.read(data, { type: 'array' })
        
        // Get first sheet
        const firstSheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[firstSheetName]
        
        // Convert to JSON
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 })
        
        // Parse test cases (skip header row if exists)
        const testCases = []
        const startRow = jsonData[0] && jsonData[0][0]?.toLowerCase().includes('test') ? 1 : 0
        
        for (let i = startRow; i < jsonData.length; i++) {
          const row = jsonData[i]
          if (!row || row.length === 0 || !row[0]) continue // Skip empty rows
          
          const testCase = {
            id: row[0] || `TC-${i + 1}`,
            description: row[1] || '',
            action: (row[2] || '').toLowerCase().trim(),
            target: row[3] || '',
            value: row[4] || '',
            expectedResult: row[5] || '',
            status: 'pending',
            result: null
          }
          
          testCases.push(testCase)
        }
        
        resolve(testCases)
      } catch (error) {
        reject(new Error(`Failed to parse Excel file: ${error.message}`))
      }
    }
    
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsArrayBuffer(file)
  })
}

/**
 * Execute a single test case
 */
export async function executeTestCase(testCase) {
  const { action, target, value } = testCase
  
  try {
    let result = null
    
    switch (action) {
      case 'click':
      case 'clickelement':
        result = await executeClick(target)
        break
        
      case 'fill':
      case 'fillfield':
      case 'type':
        result = await executeFill(target, value)
        break
        
      case 'navigate':
      case 'goto':
        result = await executeNavigate(target)
        break
        
      case 'submit':
      case 'submitform':
        result = await executeSubmit(target)
        break
        
      case 'wait':
      case 'sleep':
        result = await executeWait(parseInt(value) || 1000)
        break
        
      case 'verify':
      case 'assert':
        result = await executeVerify(target, value)
        break
        
      default:
        result = { success: false, message: `Unknown action: ${action}` }
    }
    
    return {
      ...testCase,
      status: result.success ? 'passed' : 'failed',
      result: result.message || result
    }
  } catch (error) {
    return {
      ...testCase,
      status: 'error',
      result: error.message
    }
  }
}

/**
 * Execute multiple test cases sequentially
 */
export async function executeTestSuite(testCases, onProgress) {
  const results = []
  
  for (let i = 0; i < testCases.length; i++) {
    const testCase = testCases[i]
    const result = await executeTestCase(testCase)
    results.push(result)
    
    if (onProgress) {
      onProgress({
        current: i + 1,
        total: testCases.length,
        testCase: result
      })
    }
    
    // Small delay between test cases
    await new Promise(resolve => setTimeout(resolve, 500))
  }
  
  return results
}

// Helper functions for executing actions

async function executeClick(selector) {
  let element = null
  
  // Try multiple methods to find element
  element = document.querySelector(`[data-copilot-action="${selector}"]`) ||
            document.querySelector(selector) ||
            Array.from(document.querySelectorAll('button, a, [role="button"]'))
              .find(btn => btn.textContent?.toLowerCase().includes(selector.toLowerCase()))
  
  if (element) {
    element.click()
    return { success: true, message: `Clicked: ${selector}` }
  }
  
  return { success: false, message: `Element not found: ${selector}` }
}

async function executeFill(field, value) {
  let input = null
  
  input = document.querySelector(`input[name="${field}"], textarea[name="${field}"]`) ||
          document.getElementById(field) ||
          (() => {
            const labels = Array.from(document.querySelectorAll('label'))
            const label = labels.find(l => l.textContent?.toLowerCase().includes(field.toLowerCase()))
            return label?.htmlFor ? document.getElementById(label.htmlFor) : null
          })()
  
  if (input && (input.tagName === 'INPUT' || input.tagName === 'TEXTAREA')) {
    input.value = value
    input.dispatchEvent(new Event('input', { bubbles: true }))
    input.dispatchEvent(new Event('change', { bubbles: true }))
    return { success: true, message: `Filled ${field} with ${value}` }
  }
  
  return { success: false, message: `Field not found: ${field}` }
}

async function executeNavigate(route) {
  // Trigger navigation via custom event that React Router will catch
  // Or use window.history if React Router is not available
  if (window.history && window.history.pushState) {
    window.history.pushState({}, '', route)
    // Dispatch popstate event to trigger React Router navigation
    window.dispatchEvent(new PopStateEvent('popstate'))
    // Also try hashchange if using hash routing
    if (route.startsWith('#')) {
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    }
    // Small delay to allow navigation to complete
    await new Promise(resolve => setTimeout(resolve, 300))
    return { success: true, message: `Navigated to ${route}` }
  }
  return { success: false, message: `Cannot navigate: ${route}` }
}

async function executeSubmit(selector) {
  let form = selector 
    ? document.querySelector(selector) || document.getElementById(selector)
    : document.querySelector('form')
  
  if (form && form.tagName === 'FORM') {
    form.requestSubmit()
    return { success: true, message: `Submitted form: ${selector || 'first form'}` }
  }
  
  return { success: false, message: `Form not found: ${selector || 'no form found'}` }
}

async function executeWait(ms) {
  await new Promise(resolve => setTimeout(resolve, ms))
  return { success: true, message: `Waited ${ms}ms` }
}

async function executeVerify(selector, expectedValue) {
  const element = document.querySelector(selector) || document.getElementById(selector)
  
  if (!element) {
    return { success: false, message: `Element not found: ${selector}` }
  }
  
  const actualValue = element.textContent || element.value || element.innerText
  
  if (actualValue.includes(expectedValue)) {
    return { success: true, message: `Verified: ${selector} contains "${expectedValue}"` }
  }
  
  return { 
    success: false, 
    message: `Verification failed: Expected "${expectedValue}", got "${actualValue}"` 
  }
}


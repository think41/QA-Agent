// Script to create a sample Excel test case file
const XLSX = require('xlsx');

// Sample test cases for QA Agent application
const testCases = [
  // Header row
  ['Test ID', 'Description', 'Action', 'Target', 'Value', 'Expected Result'],
  
  // Test Case 1: Navigate to home page first
  ['TC-001', 'Navigate to home page', 'navigate', '/', '', 'On home page'],
  
  // Test Case 2: Complete login flow - Fill username, password, and submit (MERGED)
  ['TC-002', 'Login flow - Fill username', 'fill', 'username', 'testuser', 'Username field filled'],
  ['TC-003', 'Login flow - Fill password', 'fill', 'password', 'testpass', 'Password field filled'],
  ['TC-004', 'Login flow - Submit form', 'submit', 'form', '', 'Form submitted'],
  
  // Test Case 5: Wait for response
  ['TC-005', 'Wait 2 seconds for response', 'wait', '', '2000', 'Waited successfully'],
  
  // Test Case 6: Verify success message
  ['TC-006', 'Verify login success message', 'verify', '.message', 'Login successful', 'Success message displayed'],
  
  // Test Case 7: Navigate to dashboard (AFTER form submission)
  ['TC-007', 'Navigate to dashboard page', 'navigate', '/next', '', 'On dashboard page'],
  
  // Test Case 8: Click View Dashboard button (alternative way)
  ['TC-008', 'Click View Dashboard button', 'click', 'View Dashboard', '', 'Button clicked'],
  
  // Test Case 9: Navigate back to home
  ['TC-009', 'Navigate back to home page', 'navigate', '/', '', 'On home page'],
  
  // Test Case 10: Verify home page title
  ['TC-010', 'Verify Welcome to QA Agent title exists', 'verify', 'h1', 'Welcome to QA Agent', 'Title found'],
  
  // Test Case 11: Click Learn More button
  ['TC-011', 'Click Learn More button', 'click', 'Learn More', '', 'Button clicked'],
];

// Create a new workbook
const workbook = XLSX.utils.book_new();

// Convert test cases to worksheet
const worksheet = XLSX.utils.aoa_to_sheet(testCases);

// Set column widths for better readability
worksheet['!cols'] = [
  { wch: 10 }, // Test ID
  { wch: 40 }, // Description
  { wch: 15 }, // Action
  { wch: 25 }, // Target
  { wch: 20 }, // Value
  { wch: 30 }  // Expected Result
];

// Add worksheet to workbook
XLSX.utils.book_append_sheet(workbook, worksheet, 'Test Cases');

// Write file
const filename = 'sample_test_cases.xlsx';
XLSX.writeFile(workbook, filename);

console.log(`✅ Sample test case file created: ${filename}`);
console.log(`📊 Total test cases: ${testCases.length - 1} (excluding header)`);
console.log(`\nTest cases included:`);
console.log(`- Navigation tests`);
console.log(`- Form filling tests`);
console.log(`- Form submission tests`);
console.log(`- Button clicking tests`);
console.log(`- Verification tests`);
console.log(`\nYou can now upload this file to the QA Agent chatbot!`);


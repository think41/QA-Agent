import React, { useRef, useState } from 'react'
import './FileUploadButton.css'

// Only show upload button when CopilotKit is enabled
const isCopilotEnabled = import.meta.env.VITE_DEPLOYED_ENV === 'qa'

function FileUploadButton() {
  // Don't render if CopilotKit is disabled
  if (!isCopilotEnabled) {
    return null
  }
  const fileInputRef = useRef(null)
  const [uploadStatus, setUploadStatus] = useState(null)

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      setUploadStatus({ success: false, message: 'Please select an Excel file (.xlsx or .xls)' })
      return
    }

    try {
      setUploadStatus({ success: null, message: 'Uploading and parsing...' })
      
      // Use the global file upload handler from CopilotKit config
      if (window.copilotKitFileUpload) {
        const result = await window.copilotKitFileUpload(file)
        
        if (result?.success) {
          setUploadStatus({ 
            success: true, 
            message: result.message,
            testCases: result.testCases 
          })
          
          // Notify the user via console (could also trigger a notification)
          console.log('Test cases loaded:', result.testCases)
        } else {
          setUploadStatus({ success: false, message: result?.message || 'Upload failed' })
        }
      } else {
        // Fallback: direct parsing
        const { parseTestCasesFromExcel } = await import('../utils/testExecutor')
        const testCases = await parseTestCasesFromExcel(file)
        setUploadStatus({ 
          success: true, 
          message: `Successfully parsed ${testCases.length} test cases`,
          testCases 
        })
      }
    } catch (error) {
      setUploadStatus({ success: false, message: error.message })
    }
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="file-upload-container">
      <input
        ref={fileInputRef}
        type="file"
        accept=".xlsx,.xls"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
        id="test-file-upload"
      />
      <label htmlFor="test-file-upload" className="file-upload-button">
        📁 Upload Test File (.xlsx)
      </label>
      {uploadStatus && (
        <div className={`upload-status ${uploadStatus.success === true ? 'success' : uploadStatus.success === false ? 'error' : 'loading'}`}>
          {uploadStatus.message}
        </div>
      )}
    </div>
  )
}

export default FileUploadButton


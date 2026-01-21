import React, { createContext, useContext, useRef } from 'react'

// Context to share component handlers for CopilotKit actions
const CopilotActionsContext = createContext(null)

export function CopilotActionsProvider({ children }) {
  const loginFormRef = useRef(null)
  
  return (
    <CopilotActionsContext.Provider value={{ loginFormRef }}>
      {children}
    </CopilotActionsContext.Provider>
  )
}

export function useCopilotActions() {
  return useContext(CopilotActionsContext)
}




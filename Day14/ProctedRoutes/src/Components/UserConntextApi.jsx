import React, { createContext, useContext, useState } from 'react'

// Step 1: Create Context
export const UserContext = createContext()

// Step 2: Context Provider
const UserContextApi = ({ children }) => {
  // Example user state
  const [user, setUser] = useState(null)

  // Data you want to provide globally
  const userData = { user, setUser }

  return (
    <UserContext.Provider value={userData}>
      {children}
    </UserContext.Provider>
  )
}

export default UserContextApi

// Step 3: Custom Hook for easy usage
export function useMyContext() {
  return useContext(UserContext)
}
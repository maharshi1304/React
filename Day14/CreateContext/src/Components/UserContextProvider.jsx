import React, { createContext, useState, useContext } from 'react'

// create context
export const UserContext = createContext()

// context provider
const UserContextProvider = ({ children }) => {
  const [name, setName] = useState("Maharshi")
  const [age, setAge] = useState(24)

  return (
    <UserContext.Provider value={{ age, setAge, name, setName }}>
      {children}
    </UserContext.Provider>
  )
}

export default UserContextProvider

// custom hook
export function useMyContext() {
  return useContext(UserContext)
}
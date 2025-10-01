
import React from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import { useMyContext } from '../Components/UserContextApi'

const ProtectedRoutes = () => {
  const { user } = useMyContext()

  return user ? <Outlet /> : <Navigate to="/login" />
}

export default ProtectedRoutes
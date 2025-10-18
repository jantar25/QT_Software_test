import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

import authService from '../services/authService';


const ProtectedAuth: React.FC = () => {
    const token = authService.getToken()

    return !token ? <Outlet /> : <Navigate to="/dashboard" />
}

export default ProtectedAuth
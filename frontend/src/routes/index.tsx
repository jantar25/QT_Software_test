import { Routes, Route } from 'react-router-dom'
import { ROUTES } from "../config/routes";

import ProtectedRoutes from './ProtectedRoutes'
import ProtectedAuth from './ProtectedAuth'

import MainLayout from '../layout/MainLayout';
import NotFound from '../screens/ErrorPages/NotFound';
import Login from '../screens/Login';
import Dashboard from '../screens/Dashboard';
import Users from '../screens/Users';
import CreateUser from '../screens/Users/create';


const AppRoutes = () => {
    return (
      <Routes>
        <Route element={<ProtectedAuth />}>
          <Route path={ROUTES.LOGIN} element={<Login />} />
        </Route>
        <Route element={<ProtectedRoutes />}>
          <Route element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path={ROUTES.USERS} element={<Users />} />
            <Route path={ROUTES.CREATE_USER} element={<CreateUser />} />
          </Route>
        </Route>
        <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
      </Routes>
    )
}

export default AppRoutes
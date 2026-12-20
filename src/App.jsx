import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import LoadingIndicator from './components/common/LoadingIndicator'
import ProtectedRoute from './components/layout/ProtectedRoute'
import MainLayout from './layouts/MainLayout'
import Login from './pages/Login'

// Each page is loaded only when it is first opened, which keeps the first download small
const Dashboard = lazy(() => import('./pages/Dashboard'))
const NotFound = lazy(() => import('./pages/NotFound'))
const LeadsList = lazy(() => import('./pages/Leads/LeadsList'))
const LeadFormPage = lazy(() => import('./pages/Leads/LeadFormPage'))
const CompaniesList = lazy(() => import('./pages/Companies/CompaniesList'))
const CompanyDetails = lazy(() => import('./pages/Companies/CompanyDetails'))
const TasksList = lazy(() => import('./pages/Tasks/TasksList'))
const UsersList = lazy(() => import('./pages/Users/UsersList'))

export default function App() {
  return (
    <Suspense fallback={<LoadingIndicator />}>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Everything inside needs a logged-in user and shares the sidebar layout */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/leads" element={<LeadsList />} />
            <Route path="/leads/new" element={<LeadFormPage />} />
            <Route path="/leads/:id/edit" element={<LeadFormPage />} />
            <Route path="/companies" element={<CompaniesList />} />
            <Route path="/companies/:id" element={<CompanyDetails />} />
            <Route path="/tasks" element={<TasksList />} />
            <Route path="/users" element={<UsersList />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  )
}

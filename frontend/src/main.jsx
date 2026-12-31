import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from "./pages/LoginPage.jsx"
import SignupPage from "./pages/SignupPage.jsx"
import { createBrowserRouter, createRoutesFromElements, Link, Route, RouterProvider } from 'react-router'
import { AuthProvider } from './contexts/AuthContext.jsx'
import Dashboard from './pages/Dashboard.jsx'
import NotesPage from './pages/NotesPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route path='/' element={<LandingPage loginHref="/login" signupHref="/signup" />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<NotesPage />} />
        <Route path="/dashboard/profile" element={<ProfilePage />} />
      </Route>
      <Route path="*" element={
        <main className="page-width py-20">
          <h1 className="mb-5 font-display text-4xl">Page not found</h1>
          <Link className="button-primary" to="/">Back to WriteDown</Link>
        </main>
      } />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)

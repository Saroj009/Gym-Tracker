import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from './context/AuthContext'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Classes from './pages/Classes'
import Membership from './pages/Membership'
import Trainers from './pages/Trainers'
import Login from './pages/Login'
import Register from './pages/Register'
import './App.css'

function PrivateRoute({ children }) {
  const { user } = useContext(AuthContext)
  return user ? children : <Navigate to="/login" />
}

function App() {
  const { user } = useContext(AuthContext)
  return (
    <Router>
      <div className="app-layout">
        {user && <Sidebar />}
        <main className="main-content">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/classes" element={<PrivateRoute><Classes /></PrivateRoute>} />
            <Route path="/membership" element={<PrivateRoute><Membership /></PrivateRoute>} />
            <Route path="/trainers" element={<PrivateRoute><Trainers /></PrivateRoute>} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App

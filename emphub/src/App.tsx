import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './components/login/login'
import './App.css'
import Profile from './pages/homepage/profilepage'
import ProtectedRoute from './protectedroutes'


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App

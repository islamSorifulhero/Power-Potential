import { Routes, Route } from 'react-router-dom'
import Landing  from './pages/Landing.jsx'
import Register from './pages/Register.jsx'
import Login    from './pages/Login.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/"         element={<Landing />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login"    element={<Login />} />
    </Routes>
  )
}

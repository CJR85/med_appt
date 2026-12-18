import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Landing_Page from './Components/Landing_Page/Landing_Page'
import Login from './Components/Login/Login'
import Navbar from './Components/Navbar/Navbar.jsx'
import Sign_Up from './Components/Sign_Up/Sign_Up'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing_Page />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Sign_Up />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

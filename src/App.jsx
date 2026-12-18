import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Landing_Page from './Components/Landing_Page/Landing_Page'
import Navbar from './Components/Navbar/Navbar.jsx'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing_Page />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

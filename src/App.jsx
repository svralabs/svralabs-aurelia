import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import Horizons from './pages/Horizons.jsx'

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/horizons" element={<Horizons />} />
        {/* alias for the second screen */}
        <Route path="/journal" element={<Home />} />
        <Route path="/journeys" element={<Home />} />
      </Routes>
    </>
  )
}

export default App
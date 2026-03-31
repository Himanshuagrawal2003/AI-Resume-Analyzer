import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import ScoreDashboard from "./pages/ScoreDashboard"

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/score" element={<ScoreDashboard />} />

      </Routes>

    </BrowserRouter>
  )
}

export default App
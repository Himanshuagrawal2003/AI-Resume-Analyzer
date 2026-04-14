import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import ScoreDashboard from "./pages/ScoreDashboard"

import NotFound from "./pages/NotFound"

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/score" element={<ScoreDashboard />} />
        <Route path="*" element={<NotFound />} />

      </Routes>

    </BrowserRouter>
  )
}

export default App
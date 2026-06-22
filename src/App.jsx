import { BrowserRouter, Routes, Route } from "react-router"
import Home from "./Features/Home/Home"
import Game from "./Features/Game/Game"
import Error from "./Features/Error/Error"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Home />} />
        <Route path="/game/:id" element={<Game />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

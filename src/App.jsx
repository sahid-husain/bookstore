import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from './Home'
import Course from "./Course"
import Contact from "./Contact"
import About from "./About"
import NotFound from "./componants/NotFound"
import Login from "./componants/Login"
import Signup from "./componants/Signup"

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Course />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
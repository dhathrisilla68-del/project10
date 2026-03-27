import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Home from "./components/Home"
import Products from "./components/Products"
import ContactForm from "./components/ContactForm"
import Dashboard from "./pages/Dashboard"

function App() {

const isLoggedIn = true

return (

<BrowserRouter>

<Navbar />

<Routes>

<Route path="/" element={<Home />} />

<Route path="/products" element={<Products />} />

<Route path="/contact" element={<ContactForm />} />

{isLoggedIn && (
<Route path="/dashboard" element={<Dashboard />} />
)}

</Routes>

</BrowserRouter>

)

}

export default App
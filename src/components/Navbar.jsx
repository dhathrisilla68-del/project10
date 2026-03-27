import { Link } from "react-router-dom"

function Navbar() {

return (

<nav className="navbar">

<h2>My SPA</h2>

<div className="nav-links">

<Link to="/">Home</Link>
<Link to="/products">Products</Link>
<Link to="/contact">Contact</Link>
<Link to="/dashboard">Dashboard</Link>

</div>
</nav>

)

}

export default Navbar
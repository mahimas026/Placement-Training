import { NavLink } from 'react-router-dom'

function NavBar() {
  return (
    // <nav>
    //   <NavLink to="/">Page 1    </NavLink>
    //   <NavLink to="/page2">Page 2    </NavLink>
    //   <NavLink to="/page3">Page 3</NavLink>
    // </nav>
     <nav className="navbar">
      <h2>MyWebsite</h2>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/portfolio">Portfolio</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
    </nav>
  )
}

export default NavBar
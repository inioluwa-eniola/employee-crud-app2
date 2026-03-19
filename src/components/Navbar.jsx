import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Employees CRUD app
      </Link>
      <div className="navbar-links">
        <Link to="/" className="navbar-link">
          Home
        </Link>
        <Link to="/employees" className="navbar-link">
          Employees
        </Link>
      </div>
      <div className="navbar-auth">
        <Link to="/login" className="btn btn-secondary">
          Login
        </Link>
        <Link to="/signup" className="btn btn-primary">
          Sign Up
        </Link>
      </div>
    </nav>
  )
}

export default Navbar

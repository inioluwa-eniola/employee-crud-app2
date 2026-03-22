import React from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { FiLogOut } from "react-icons/fi";

const Navbar = () => {
  const { admin, logOut } = useAuth();
  const navigate = useNavigate()
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Employees CRUD app
      </Link>
      <div className="navbar-links">
        <Link to="/" className="navbar-link">
          Home
        </Link>
        {admin && (
          <Link to="/employees" className="navbar-link">
            Employees
          </Link>
        )}
      </div>
      {admin ? (
        <div className="navbar-logged-in-admin-container">
          <p className="navbar-logged-in-admin">Hello, {admin.name}</p>
          <FiLogOut 
            onClick={() => {
              if (window.confirm(`Are you sure you want to log out ${admin.name}?`)) {
                logOut()
                navigate("/")
              }
            }}
          />
        </div>
      ) : (
        <div className="navbar-auth">
          <Link to="/login" className="btn btn-secondary">
            Login
          </Link>
          <Link to="/signup" className="btn btn-primary">
            Sign Up
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

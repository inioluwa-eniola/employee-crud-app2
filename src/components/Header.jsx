import React from "react";
import { MdDarkMode } from "react-icons/md";
import { Link } from "react-router";

const Header = () => {
  return (
    <div className="header">
      <Link className="link" to="/employees/add">
        <button className="btn header-add-employee-btn">Add Employee</button>
      </Link>
      <div className="header-input-toggle">
        <input type="text" className="header-search-input" />
        <div className="header-toggle-icon-container">
          <MdDarkMode className="header-toggle-icon" />
        </div>
      </div>
    </div>
  );
};

export default Header;

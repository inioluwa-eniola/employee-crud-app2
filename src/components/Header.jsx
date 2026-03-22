import React from "react";
import { MdOutlineDarkMode } from "react-icons/md";
import { Link } from "react-router";
import { useEmployee } from "../hooks/useEmployee"

const Header = () => {
  const { handleInputChange } = useEmployee();
  return (
    <div className="header">
      <Link className="link" to="/employees/add">
        <button className="btn header-add-employee-btn">Add Employee</button>
      </Link>
      <div className="header-input-toggle">
        <div className="input-section">
          <input
            onChange={({ target }) => {
              handleInputChange(target.value)
            }}
            type="text"
            className="header-search-input"
          />
        </div>
        <div className="header-toggle-icon-container">
          <MdOutlineDarkMode className="header-toggle-icon" />
        </div>
      </div>
    </div>
  );
};

export default Header;

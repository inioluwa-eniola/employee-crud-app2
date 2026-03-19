import React, { useEffect, useRef, useState } from "react";
import { removeEmployee } from "../services/employee";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { BsThreeDots } from "react-icons/bs";
import { Link } from "react-router";

const ActionsDropdown = ({ employee }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const handleDelete = async () => {
    window.confirm(
      `Are you sure you want to delete ${employee.basic_information.name}`,
    )
      ? await removeEmployee(employee.id)
      : null;
  };

  return (
    <div ref={dropdownRef} className="table-actions-dropdown">
      <div
        className="table-action-dots-icon-container"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <BsThreeDots className="table-action-dots-icon" />
      </div>
      {isOpen && (
        <div className="table-actions-dropdown-content">
          <Link className="table-actions-dropdown-content-edit-employee-link" to={`/employees/${employee.id}/edit_all_information`}>
            <div className="table-actions-dropdown-content-edit-employee">
              <MdEdit />
              <p>edit</p>
            </div>
          </Link>
          <div
            onClick={handleDelete}
            className="table-actions-dropdown-content-delete-employee"
          >
            <MdDelete />
            <p>delete</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActionsDropdown;

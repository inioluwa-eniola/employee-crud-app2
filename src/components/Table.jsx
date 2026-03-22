import React from "react";
import GenderBadge from "./GenderBadge";
import StatusBadge from "./StatusBadge";
import ActionsDropdown from "./ActionsDropdown";
import { Link } from "react-router";
import { useEmployee } from "../hooks/useEmployee"

const Table = () => {
  const { employees } = useEmployee();

  return (
    employees && (
      <div className="table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Salary</th>
              <th>Status</th>
              <th>Gender</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>
                  <Link to={`/employees/${employee.id}`} className="link">
                    <div className="table-profile">
                      <div className="table-profile-image-container">
                        <img
                          className="table-profile-image"
                          src={employee.basic_information.image_url}
                          alt={employee.basic_information.name}
                        />
                      </div>
                      <p className="table-profile-name">
                        {`${employee.basic_information.first_name} ${employee.basic_information.last_name}`}
                      </p>
                    </div>
                  </Link>
                </td>
                <td>{employee.basic_information.email}</td>
                <td>{employee.basic_information.role}</td>
                <td>{`$${employee.job_information.salary}`}</td>
                <td>
                  <StatusBadge status={employee.basic_information.status} />
                </td>
                <td>
                  <GenderBadge gender={employee.basic_information.gender} />
                </td>
                <td>
                  <ActionsDropdown employee={employee} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  );
};

export default Table;

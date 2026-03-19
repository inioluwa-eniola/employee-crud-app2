import React, { createContext } from "react";
import { getAllEmployees } from "../services/employee";
import { useState, useEffect } from "react";

const EmployeesContext = createContext();

const EmployeesProvider = ({ children }) => {
  const [employees, setEmployees] = useState();

  useEffect(() => {
    const fetch = async () => {
      const employees = await getAllEmployees();
      setEmployees(employees);
    };
    fetch();
  }, [employees]);

  return (
    <EmployeesContext.Provider value={{ employees }}>
      {children}
    </EmployeesContext.Provider>
  );
};

export default EmployeesProvider;
export { EmployeesContext };

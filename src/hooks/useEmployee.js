import { useContext } from "react";
import { EmployeesContext } from "../context/EmployeesContext";

const useEmployee = () => {
  const context = useContext(EmployeesContext);
  return context;
};

export { useEmployee };

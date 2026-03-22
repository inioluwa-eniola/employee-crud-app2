import React, { createContext } from "react";
import { getAllEmployees } from "../services/employee";
import { useState, useEffect } from "react";

const EmployeesContext = createContext();

const EmployeesProvider = ({ children }) => {
  const [allEmployees, setAllEmployees] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [searchResultsLength, setSearchResultsLength] = useState(0);

  useEffect(() => {
    const fetch = async () => {
      const data = await getAllEmployees();
      setAllEmployees(data);
      setEmployees(data);
    };
    fetch();
  }, []);

  const handleInputChange = (currentInput) => {
    const prefixes = ["@name", "@email", "@role", "@gender", "@status"];
    const matchedPrefix = prefixes.find((p) =>
      new RegExp(`^${p}`, "i").test(currentInput),
    );

    if (!matchedPrefix) return;

    const query = currentInput
      .slice(matchedPrefix.length)
      .trim()
      .toLowerCase();

    // if (!currentInput) {
    //   setEmployees(allEmployees);
    //   setSearchResultsLength(0);
    //   return;
    // }
    // const nameResult = /^@name/i.test(currentInput);
    // const emailResult = /^@email/i.test(currentInput);
    // const roleResult = /^@role/i.test(currentInput);
    // const genderResult = /^@gender/i.test(currentInput);
    // const statusResult = /^@status/i.test(currentInput);

    // let query;

    // if (nameResult) {
    //   const name = currentInput.split("@name")[1];
    //   console.log(name);
    //   query = [...name]
    //     .filter((item) => item !== " ")
    //     .join("")
    //     .toLowerCase();
    // } else if (emailResult) {
    //   const email = currentInput.split("@email")[1];
    //   query = [...email]
    //     .filter((item) => item !== " ")
    //     .join("")
    //     .toLowerCase();
    // } else if (roleResult) {
    //   const role = currentInput.split("@role")[1];
    //   query = [...role]
    //     .filter((item) => item !== " ")
    //     .join("")
    //     .toLowerCase();
    // } else if (genderResult) {
    //   const gender = currentInput.split("@gender")[1];
    //   query = [...gender]
    //     .filter((item) => item !== " ")
    //     .join("")
    //     .toLowerCase();
    // } else if (statusResult) {
    //   const status = currentInput.split("@status")[1];
    //   query = [...status]
    //     .filter((item) => item !== " ")
    //     .join("")
    //     .toLowerCase();
    // }

    // console.log({ query });

    let filteredEmployees;

    if (nameResult) {
      filteredEmployees = allEmployees.filter((employee) =>
        [...query].every((item) =>
          [...(employee.name?.toLowerCase() ?? "")].includes(item),
        ),
      );
    if (nameResult) {
      filteredEmployees = allEmployees.filter((employee) =>
        [...query].every((item) =>
          [...(employee.name?.toLowerCase() ?? "")].includes(item),
        ),
      );
      console.log(filteredEmployees);
      setEmployees(filteredEmployees);
      setSearchResultsLength(filteredEmployees.length);
    } else if (roleResult) {
      filteredEmployees = allEmployees.filter((employee) =>
        [...query].every((item) =>
          [...(employee.role?.toLowerCase() ?? "")].includes(item),
        ),
      );
      console.log(filteredEmployees);
      setEmployees(filteredEmployees);
      setSearchResultsLength(filteredEmployees.length);
    } else if (emailResult) {
      filteredEmployees = allEmployees.filter((employee) =>
        [...query].every((item) =>
          [...(employee.email?.toLowerCase() ?? "")].includes(item),
        ),
      );
      console.log(filteredEmployees);
      setEmployees(filteredEmployees);
      setSearchResultsLength(filteredEmployees.length);
    } else if (genderResult) {
      filteredEmployees = allEmployees.filter(
        (employee) => employee.gender?.toLowerCase() === query,
      );
      console.log(filteredEmployees);
      setEmployees(filteredEmployees);
      setSearchResultsLength(filteredEmployees.length);
    } else if (statusResult) {
      if (query === "active" || query === "inactive") {
        filteredEmployees = allEmployees.filter(
          (employee) => employee.status?.toLowerCase() === query,
        );
      } else {
        filteredEmployees = allEmployees.filter((employee) =>
          [...query].every((item) =>
            [...(employee.status?.toLowerCase() ?? "")].includes(item),
          ),
        );
      }
      console.log(filteredEmployees);
      setEmployees(filteredEmployees);
      setSearchResultsLength(filteredEmployees.length);
    }
  };

  return (
    <EmployeesContext.Provider
      value={{ employees, handleInputChange, searchResultsLength }}
    >
      {children}
    </EmployeesContext.Provider>
  );
};

export default EmployeesProvider;
export { EmployeesContext };

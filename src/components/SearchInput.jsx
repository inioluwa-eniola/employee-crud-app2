import React from "react";
import { useEmployee } from "../hooks/useEmployee";

const SearchInput = () => {
  const { handleInputChange } = useEmployee();
  return (
    <div>
      <input
        onChange={({ target }) => {
          handleInputChange(target.value);
        }}
        className="search-input"
        type="text"
        placeholder="search"
      />
    </div>
  );
};

export default SearchInput;

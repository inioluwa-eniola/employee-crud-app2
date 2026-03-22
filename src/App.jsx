import React from "react";
import { Routes, Route } from "react-router";
import LandingPage from "./pages/LandingPage";
import EmployeeProfilePage from "./pages/EmployeeProfilePage";
import EmployeeInformationEditPage from "./pages/EmployeeInformationEditPage";
import EmployeesPage from "./pages/EmployeesPage";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import EmployeeAdditionPage from "./pages/EmployeeAdditionPage";
import EmployeeBIEditPage from "./pages/EmployeeBIEditPage";
import EmployeePIEditPage from "./pages/EmployeePIEditPage";
import EmployeeJIEditPage from "./pages/EmployeeJIEditPage";
import EmployeesProvider from "./context/EmployeesContext";
import AuthProvider from "./context/AuthContext";

const App = () => {
  return (
    <div>
      <EmployeesProvider>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/employees/:id" element={<EmployeeProfilePage />} />
            <Route
              path="/employees/:id/edit_all_information"
              element={<EmployeeInformationEditPage />}
            />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/employees/add" element={<EmployeeAdditionPage />} />
            <Route
              path="/employees/:id/edit_basic_information"
              element={<EmployeeBIEditPage />}
            />
            <Route
              path="/employees/:id/edit_personal_information"
              element={<EmployeePIEditPage />}
            />
            <Route
              path="/employees/:id/edit_job_information"
              element={<EmployeeJIEditPage />}
            />
          </Routes>
        </AuthProvider>
      </EmployeesProvider>
    </div>
  );
};

export default App;

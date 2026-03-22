import { useState, createContext } from "react";
import { adminSignUp, adminLogIn } from "../services/auth";
import { setToken } from "../services/employee"
import { useLocalStorage } from "../hooks/useLocalStorage";

const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const { setItem, getItem, removeItem } = useLocalStorage();
  const [admin, setAdmin] = useState(getItem("loggedInAdmin") ?? null);
  const [error, setError] = useState();

  async function signUp(name, username, email, password) {
    try {
      const newAdmin = await adminSignUp(name, username, email, password);
      console.log("Admin signed up", newAdmin);
      return { success: true };
    } catch (error) {
      console.log({ error, reason: "Username already exists" });
      return {
        success: false,
        error: "username already exists",
        errorMessae: error,
      };
    }
  }

  async function logIn(username, password) {
    try {
      const admin = await adminLogIn(username, password);
      console.log("Admin logged In", admin);
      if (!admin) {
        return { success: false, error: "Admin does not exist" };
      }
      setAdmin(admin);
      setToken(admin?.token);
      setItem("loggedInAdmin", admin);
      return { success: true };
    } catch (error) {
      console.log({ error, reason: "Invalid username or password" });
      return {
        success: false,
        error: "Invalid username or password",
        errorMessage: error,
      };
    }
  }

  function logOut() {
    try {
      removeItem("loggedInAdmin");
      setAdmin(null);
    } catch (error) {
      console.log({
        error,
        message: "error removing the loggedInAdmin from local storage",
      });
    }
  }

  function handleError(message) {
    message !== null ? setError(message) : setError(null);
  }

  return (
    <AuthContext.Provider
      value={{ admin, signUp, logIn, logOut, error, handleError }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export { AuthContext };

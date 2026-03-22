import axios from "axios";

const adminSignUp = async (name, username, email, password) => {
  const response = await axios.post("/api/admins", {
    name,
    username,
    email,
    password,
  });
  console.log(response.data)
  return response.data;
};

const adminLogIn = async (username, password) => {
  const response = await axios.post("/api/login", { username, password });
  return response.data;
};

export { adminSignUp, adminLogIn };

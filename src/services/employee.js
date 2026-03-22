import axios from "axios";

let token = null;

function setToken (newToken){
  token = `Bearer ${newToken}`;
};

const getAllEmployees = async () => {
  const response = await axios.get("/api/employees");
  return response.data;
};

const getEmployee = async (id) => {
  const response = await axios.get(`/api/employees/${id}`);
  return response.data;
};

const createEmployee = async (payload) => {
  const config = {
    headers: { Authorization: token },
  };
  console.log({ token });
  const response = await axios.post("/api/employees", payload, config);
  return response.data;
};

const removeEmployee = async (id) => {
  const response = await axios.delete(`/api/employees/${id}`);
  return response.data;
};

const updateEmployee = async (id, payload) => {
  const response = await axios.put(
    `/api/employees/${id}/edit_all_information`,
    payload,
  );
  return response.data;
};

const updateBI = async (id, payload) => {
  const response = await axios.post(`/api/employees/${id}/basic`, payload);
  return response.data;
};

const updatePI = async (id, payload) => {
  const response = await axios.post(`/api/employees/${id}/personal`, payload);
  return response.data;
};
const updateJI = async (id, payload) => {
  const response = await axios.post(`/api/employees/${id}/job`, payload);
  return response.data;
};

export {
  setToken, 
  getEmployee,
  updateEmployee,
  createEmployee,
  getAllEmployees,
  removeEmployee,
  updateBI,
  updatePI,
  updateJI,
};

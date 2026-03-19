import axios from "axios";

const getAllEmployees = async () => {
  const response = await axios.get("/api/employees");
  return response.data;
};

const getEmployee = async (id) => {
  const response = await axios.get(`/api/employees/${id}`);
  return response.data;
};


const removeEmployee = async (id) => {
  const response = await axios.delete(`/api/employees/${id}`);
  return response.data;
};

const updateBI = async (id) => {
  const response = await axios.post(`/api/employees/${id}/basic`)
  return response.data;
}


export { getEmployee, getAllEmployees, removeEmployee, updateBI };

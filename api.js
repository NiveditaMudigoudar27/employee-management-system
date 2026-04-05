import axios from "axios";

const API = "http://localhost:5000/api/employees";

export const addEmployee = (data) => axios.post(API, data);
export const getEmployees = () => axios.get(API);
export const deleteEmployee = (id) => axios.delete(`${API}/${id}`);
export const updateEmployee = (id, data) => axios.put(`${API}/${id}`, data);
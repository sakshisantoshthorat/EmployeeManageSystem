import axios from "axios";

const REST_API_BASE_URL = "http://localhost:8080/api/employees";
export const listEmployees = () => axios.get(REST_API_BASE_URL);

export const createEmp = (emp) => axios.post(REST_API_BASE_URL, emp);

export const getEmp = (empId) => axios.get(REST_API_BASE_URL + '/' + empId);

export const updateEmp = (empId,emp) => axios.put(REST_API_BASE_URL + '/' + empId,emp);

export const deleteEmp = (empId) => axios.delete(REST_API_BASE_URL + '/' + empId);
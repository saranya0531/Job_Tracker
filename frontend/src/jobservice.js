import axios from "axios";

const BASE_URL = "http://localhost:8080/api/jobs";

export const getJobs = () => axios.get(BASE_URL);
export const addJob = (job) => axios.post(BASE_URL, job);
export const deleteJob = (id) => axios.delete(`${BASE_URL}/${id}`);
export const filterByStatus = (status) => axios.get(`${BASE_URL}/status/${status}`);
export const searchByCompany = (name) => axios.get(`${BASE_URL}/search?name=${name}`);
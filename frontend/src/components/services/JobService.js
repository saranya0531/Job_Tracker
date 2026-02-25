import axios from "axios";

const BASE_URL = "http://localhost:8080/api/jobs";

const getAllJobs = () => {
  return axios.get(BASE_URL);
};

const addJob = (job) => {
  return axios.post(BASE_URL, job);
};

const deleteJob = (id) => {
  return axios.delete(`${BASE_URL}/${id}`);
};

const getJobsByStatus = (status) => {
  return axios.get(`${BASE_URL}/status/${status}`);
};

const searchJobs = (name) => {
  return axios.get(`${BASE_URL}/search?name=${name}`);
};

export default {
  getAllJobs,
  addJob,
  deleteJob,
  getJobsByStatus,
  searchJobs
};
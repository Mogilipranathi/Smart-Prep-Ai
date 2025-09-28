import axios from "axios";

const API_URL = "http://localhost:8000/api/papers";

export const uploadPaper = (subject, file) => {
  const formData = new FormData();
  formData.append("subject", subject);
  formData.append("file", file);
  return axios.post(`${API_URL}/upload`, formData);
};

export const fetchPapers = (filters) => {
  return axios.get(API_URL, { params: filters });
};
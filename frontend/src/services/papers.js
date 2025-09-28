import axios from 'axios';

const API_URL = 'http://localhost:5000/api/papers';
const token = localStorage.getItem('token');

const headers = {
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'multipart/form-data'
};

export default {
  async getPapers(filters = {}) {
    const params = new URLSearchParams();
    for (const key in filters) {
      if (filters[key]) {
        params.append(key, filters[key]);
      }
    }
    
    const response = await axios.get(`${API_URL}?${params.toString()}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return response.data;
  },
  
  async uploadPaper({ subject, branch, year, semester, file }) {
    const formData = new FormData();
    formData.append('subject', subject);
    formData.append('branch', branch);
    formData.append('year', year);
    formData.append('semester', semester);
    formData.append('paper', file);
    
    const response = await axios.post(API_URL, formData, { headers });
    return response.data;
  },
  
  async deletePaper(id) {
    const response = await axios.delete(`${API_URL}/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return response.data;
  }
};
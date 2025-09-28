import axios from "axios";

const API_URL = "http://localhost:3000";  // Change if using a live server

// ✅ Upload File API
export const uploadQuestionPaper = async (file, subject, branch, semester, year) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("subject", subject);
    formData.append("branch", branch);
    formData.append("semester", semester);
    formData.append("year", year);

    const response = await axios.post(`${API_URL}/upload`, formData);
    return response.data;
};

// ✅ Fetch Papers API
export const getAllPapers = async () => {
    const response = await axios.get(`${API_URL}/papers`);
    return response.data;
};

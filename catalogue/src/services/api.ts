import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const fetchCourses = async (filters = {}) => {
  const res = await api.get("/courses", {
    params: filters, // 👈 filters send here
  });
  return res.data;
};

export const fetchTopics = async () => {
  const res = await api.get("/topics");
  return res.data;
};

export default api;

import axios from "axios";

// Create axios instance
const api = axios.create({
  baseURL: "", // empty = same domain (works in production)
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Get all jobs
export const getJobs = async () => {
  try {
    const res = await api.get("/jobs");
    return res.data;
  } catch (error) {
    console.error("Error fetching jobs:", error);
    throw error;
  }
};

// ✅ Add new job
export const addJob = async (job) => {
  try {
    const res = await api.post("/jobs", job);
    return res.data;
  } catch (error) {
    console.error("Error adding job:", error);
    throw error;
  }
};

// ✅ Delete job
export const deleteJob = async (id) => {
  try {
    const res = await api.delete(`/jobs/${id}`);
    return res.data;
  } catch (error) {
    console.error("Error deleting job:", error);
    throw error;
  }
};

export default api;
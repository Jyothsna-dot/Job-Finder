import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export async function fetchJobs(){
  try {
    const res = await axios.get(`${API_URL}/jobs`);
    return res.data;
  } catch (err) {
    console.error("Error fetching jobs:", err);
    return [];
  }
}

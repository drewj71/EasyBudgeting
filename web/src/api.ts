// src/apiClient.ts
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5023/api", // your API base URL
});

export const setAuthToken = (token: string | null) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};

export default api;

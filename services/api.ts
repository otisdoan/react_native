import axios from "axios";

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 10000,
});

api.interceptors.request.use(async (config) => {
  // Lấy token từ store hoặc SecureStore
  const token = ""; // TODO: get from Redux/Zustand
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

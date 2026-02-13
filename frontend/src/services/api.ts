import axios from "axios";
import { decryptPayload } from "../utils/decrypt-payload";

const BASE_URL = import.meta.env.VITE_API_URL;
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    // Check if the error status is 401 Unauthorized
    if (error.response.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // 👇 Queue the request while token is refreshing
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token: string) => {
              originalRequest._retry = true;
              originalRequest.headers.Authorization = `Bearer ${token}`;
              resolve(axiosInstance(originalRequest));
            },
            reject: (err: any) => reject(err),
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;
      try {
        console.log("Interceptor called");
        const response = await refreshToken();
        console.log("Refresh token response:", response.data);
        const payload = decryptPayload(response.data);
        const newAccessToken = payload.access_token;
        processQueue(null, newAccessToken);
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        console.error("Token refresh failed:", refreshError);
        window.location.href = "/";
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  },
);

export const signup = async (payload: {
  name: string;
  email: string;
  phone_number?: string;
  password: string;
}) => {
  try {
    const response = await axiosInstance.post("/auth/signup", payload);
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data || error.message;
    console.error("Error while signing up", errorMessage);
    return error.response?.data || error.message;
  }
};
export const login = async (payload: { email: string; password: string }) => {
  try {
    const response = await axiosInstance.post("/auth/login", payload);
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data || error.message;
    console.error("Error while logging in", errorMessage);
    return error.response?.data || error.message;
  }
};

export const logout = async () => {
  try {
    const response = await axiosInstance.get("/auth/logout");
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data || error.message;
    console.error("Error while logging out", errorMessage);
    return error.response?.data || error.message;
  }
};

const refreshToken = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/auth/refresh-token`);
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data || error.message;
    console.error("Error while refreshing token", errorMessage);
    return error.response?.data || error.message;
  }
};

export const getTasks = async () => {
  try {
    const response = await axiosInstance.get("/task");
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data || error.message;
    console.error("Error while getting tasks", errorMessage);
    return error.response?.data || error.message;
  }
};
export const getTaskDetails = async (taskId: string) => {
  try {
    const response = await axiosInstance.get(`/task/${taskId}`);
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data || error.message;
    console.error("Error while getting task details", errorMessage);
    return error.response?.data || error.message;
  }
};

export const createTask = async (payload: any) => {
  try {
    const response = await axiosInstance.post("/task", payload, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data || error.message;
    console.error("Error while creating task", errorMessage);
    return error.response?.data || error.message;
  }
};

export const deleteTasks = async (taskId: string[]) => {
  try {
    const response = await axiosInstance.post("task/delete-tasks", {
      taskIds: taskId,
    });
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data || error.message;
    console.error("Error while deleting task", errorMessage);
    return error.response?.data || error.message;
  }
};

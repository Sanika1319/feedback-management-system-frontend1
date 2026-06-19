import axios from "axios";

const BASE_URL = "http://localhost:8080";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      switch (error.response.status) {
        case 401:
          localStorage.removeItem("token");
          break;

        case 403:
          console.error("Access forbidden");
          break;

        case 404:
          console.error("Resource not found");
          break;

        case 500:
          console.error("Internal server error");
          break;

        default:
          break;
      }
    }

    return Promise.reject(error);
  }
);

const authService = {

  // Register
  register: async (name, email, password) => {
    try {

      const response = await api.post(
        "/auth/register",
        {
          name,
          email,
          password,
        }
      );

      return response.data;

    } catch (error) {

      console.error("Registration failed", error);

      throw error;
    }
  },

   // Login
  login: async (email, password) => {
    try {
      localStorage.removeItem("token");

      const response = await api.post("/auth/login", {
        email,
        password,
      });

      const token = response.data;

      console.log("JWT TOKEN:", token);

      localStorage.setItem("token", token);

      console.log(
        "Stored Token:",
        localStorage.getItem("token")
      );

      return token;
    } catch (error) {
      console.error("Login Failed", error);
      throw error;
    }
  },


  // Current User
  currentUser: async () => {

    try {

      const response =
        await api.get("/user/currentUser");

      localStorage.setItem(
        "user",
        JSON.stringify(response.data)
      );

      return response.data;

    } catch (error) {

      console.error(
        "Failed to load current user"
      );

      throw error;
    }
  },

  // Logout
  logout: () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },
};

export { api, authService };
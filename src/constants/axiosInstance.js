import axios from "axios";
import Cookies from "js-cookie";

const axiosInstance = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:8080",

  timeout: 10000,

  withCredentials: true,

  headers: {
    "Content-Type": "application/json",
  },
});

/* =========================
   REQUEST INTERCEPTOR
========================= */

axiosInstance.interceptors.request.use(
  (config) => {
    return config;
  },

  (error) => Promise.reject(error)
);

/* =========================
   RESPONSE INTERCEPTOR
========================= */

axiosInstance.interceptors.response.use(
  (response) => response,

  (error) => {
    const status = error.response?.status;

    const isLoginPage =
      globalThis.location.pathname === "/login";

    /* ===== 401 Unauthorized ===== */

    if (status === 401) {
      Cookies.remove("user");

      if (!isLoginPage) {
        globalThis.location.href = "/login";
      }
    }

    /* ===== 403 Forbidden ===== */

    if (status === 403 && !isLoginPage) {
      globalThis.location.href =
        "/unauthorized";
    }

    /* ===== Server Error ===== */

    if (status >= 500) {
      console.error(
        "Server Error:",
        error.response?.data?.message
      );
    }

    /* ===== Network Error ===== */

    if (!error.response) {
      console.error(
        "Network Error: Backend may be down"
      );
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
import axiosInstance from "../constants/axiosInstance";
import { API_ENDPOINTS } from "../constants/apiEndPoints";
import Cookies from "js-cookie";

const COOKIE_OPTIONS = {
  expires: 7,
  secure: false,
  sameSite: "Strict",
};

/* =========================
   SAVE USER
========================= */

const saveUser = (user) => {
  if (user) {
    const { username, role } = user;

    Cookies.set(
      "user",
      JSON.stringify({ username, role }),
      COOKIE_OPTIONS
    );
  }
};

/* =========================
   LOGIN
========================= */

const login = async (data) => {
  const response = await axiosInstance.post(
    API_ENDPOINTS.AUTH.LOGIN,
    data
  );

  saveUser(response.data);

  return response.data;
};

/* =========================
   REGISTER
========================= */

const register = async (data) => {
  const response = await axiosInstance.post(
    API_ENDPOINTS.AUTH.REGISTER,
    data
  );

  return response.data;
};

/* =========================
   LOGOUT
========================= */

const logout = async () => {
  try {
    await axiosInstance.post(API_ENDPOINTS.AUTH.LOGOUT);
  } catch {
    // ignore API failure
  } finally {
    Cookies.remove("user");
  }
};

/* =========================
   GET USER
========================= */

const getUser = () => {
  try {
    const user = Cookies.get("user");

    return user ? JSON.parse(user) : null;
  } catch {
    Cookies.remove("user");
    return null;
  }
};

/* =========================
   IS AUTHENTICATED
========================= */

const isAuthenticated = () => {
  try {
    return !!Cookies.get("user");
  } catch {
    return false;
  }
};

/* =========================
   GET ROLE
========================= */

const getRole = () => {
  const user = getUser();

  return user?.role || null;
};

const AuthService = {
  login,
  register,
  logout,
  getUser,
  isAuthenticated,
  getRole,
};

export default AuthService;
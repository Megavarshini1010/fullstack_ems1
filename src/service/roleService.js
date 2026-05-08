// ─────────────────────────────────────────────
//  service/roleService.js
//  All API calls for roles via axiosInstance + API_ENDPOINTS
// ─────────────────────────────────────────────
import axiosInstance from "../constants/axiosInstance";
import { API_ENDPOINTS } from "../constants/apiEndPoints";

const { ROLES } = API_ENDPOINTS;

export const getRoles = async () => {
  const res = await axiosInstance.get(ROLES.GET_ALL);
  return res?.data?.data ?? [];
};

export const addRole = async (payload) => {
  const res = await axiosInstance.post(ROLES.CREATE, payload);
  return res?.data;
};

export const updateRole = async (id, payload) => {
  const res = await axiosInstance.put(ROLES.UPDATE(id), payload);
  return res?.data;
};

export const deleteRole = async (id) => {
  const res = await axiosInstance.delete(ROLES.DELETE(id));
  return res?.data;
};

export const getRoleEmployeeCount = async (id) => {
  const res = await axiosInstance.get(ROLES.EMPLOYEE_COUNT(id));
  return res?.data?.data ?? 0;
};
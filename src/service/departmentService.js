// ─────────────────────────────────────────────
//  services/departmentService.js
//  All API calls for departments via axiosInstance + API_ENDPOINTS constants
// ─────────────────────────────────────────────
import axiosInstance from "../constants/axiosInstance";
import { API_ENDPOINTS } from "../constants/apiEndPoints";

const { DEPARTMENTS } = API_ENDPOINTS;

export const getDepartments = async () => {
  const res = await axiosInstance.get(DEPARTMENTS.GET_ALL);
  return res?.data?.data ?? [];
};

export const addDepartment = async (payload) => {
  const res = await axiosInstance.post(DEPARTMENTS.CREATE, payload);
  return res?.data;
};

export const updateDepartment = async (id, payload) => {
  const res = await axiosInstance.put(DEPARTMENTS.UPDATE(id), payload);
  return res?.data;
};

export const deleteDepartment = async (id) => {
  const res = await axiosInstance.delete(DEPARTMENTS.DELETE(id));
  return res?.data;
};

export const getDepartmentEmployeeCount = async (id) => {
  const res = await axiosInstance.get(DEPARTMENTS.EMPLOYEE_COUNT(id));
  return res?.data?.data ?? 0;
};
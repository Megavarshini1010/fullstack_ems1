// ─────────────────────────────────────────────
//  service/employeeService.js
//  All API calls matching EmployeeController + DocumentController
// ─────────────────────────────────────────────
import axiosInstance from "../constants/axiosInstance";
import { API_ENDPOINTS } from "../constants/apiEndPoints";

const { EMPLOYEES, DOCUMENTS } = API_ENDPOINTS;

// ── Employee CRUD ─────────────────────────────

// POST /api/employees
export const createEmployee = async (payload) => {
  const res = await axiosInstance.post(EMPLOYEES.CREATE, payload);
  return res?.data?.data;
};

// GET /api/employees?keyword=&departmentId=&roleId=&status=&page=&size=&sortBy=&sortDir=
export const getAllEmployees = async ({ keyword = "", departmentId, roleId, status, page = 0, size = 15, sortBy, sortDir } = {}) => {
  const params = new URLSearchParams();
  if (keyword)      params.append("keyword", keyword);
  if (departmentId) params.append("departmentId", departmentId);
  if (roleId)       params.append("roleId", roleId);
  if (status)       params.append("status", status);
  params.append("page", page);
  params.append("size", size);
  if (sortBy)  params.append("sortBy", sortBy);
  if (sortDir) params.append("sortDir", sortDir);
  const res = await axiosInstance.get(`${EMPLOYEES.GET_ALL}?${params.toString()}`);
  return res?.data?.data; // Page<EmployeeListResponse>
};

// GET /api/employees/:id
export const getEmployeeById = async (id) => {
  const res = await axiosInstance.get(EMPLOYEES.GET_BY_ID(id));
  return res?.data?.data; // EmployeeDetailsResponse
};

// PUT /api/employees/:id
export const updateEmployee = async (id, payload) => {
  const res = await axiosInstance.put(EMPLOYEES.UPDATE(id), payload);
  return res?.data?.data;
};

// PATCH /api/employees/:id/salary
export const updateSalary = async (id, salary) => {
  const res = await axiosInstance.patch(`${EMPLOYEES.UPDATE(id)}/salary`, null, { params: { salary } });
  return res?.data?.data;
};

// PATCH /api/employees/:id/status
export const updateStatus = async (id, status) => {
  const res = await axiosInstance.patch(`${EMPLOYEES.UPDATE(id)}/status`, null, { params: { status } });
  return res?.data?.data;
};

// POST /api/employees/:id/profile-image  (multipart)
export const uploadProfileImage = async (id, file) => {
  const form = new FormData();
  form.append("file", file);
  const res = await axiosInstance.post(EMPLOYEES.PROFILE_IMAGE(id), form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res?.data?.data;
};

// DELETE /api/employees/:id  (soft delete)
export const softDeleteEmployee = async (id) => {
  const res = await axiosInstance.delete(EMPLOYEES.DELETE(id));
  return res?.data;
};

// DELETE /api/employees/:id/permanent  (hard delete)
export const hardDeleteEmployee = async (id) => {
  const res = await axiosInstance.delete(EMPLOYEES.PERMANENT_DELETE(id));
  return res?.data;
};

// ── Document API ──────────────────────────────

// POST /api/documents  (multipart: employeeId, documentType, file)
export const uploadDocument = async ({ employeeId, documentType, file }) => {
  const form = new FormData();
  form.append("employeeId",    employeeId);
  form.append("documentType",  documentType);
  if (file) form.append("file", file);
  const res = await axiosInstance.post(DOCUMENTS.UPLOAD, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res?.data?.data;
};

// GET /api/documents/employee/:employeeId
export const getDocumentsByEmployee = async (employeeId) => {
  const res = await axiosInstance.get(DOCUMENTS.BY_EMPLOYEE(employeeId));
  return res?.data?.data ?? [];
};

// GET /api/documents/employee/:employeeId/:documentType
export const getDocumentByType = async (employeeId, documentType) => {
  const res = await axiosInstance.get(DOCUMENTS.BY_TYPE(employeeId, documentType));
  return res?.data?.data;
};

// GET /api/documents/employee/:employeeId/download?documentType=
export const downloadDocument = async (employeeId, documentType) => {
  const res = await axiosInstance.get(DOCUMENTS.DOWNLOAD(employeeId), {
    params: { documentType },
    responseType: "blob",
  });
  return res;
};

// PUT /api/documents/:employeeId/:documentType  (re-upload)
export const updateDocument = async (employeeId, documentType, file) => {
  const form = new FormData();
  if (file) form.append("file", file);
  const res = await axiosInstance.put(DOCUMENTS.UPDATE(employeeId, documentType), form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res?.data?.data;
};

// DELETE /api/documents/:employeeId/:documentType  (soft)
export const softDeleteDocument = async (employeeId, documentType) => {
  const res = await axiosInstance.delete(DOCUMENTS.DELETE(employeeId, documentType));
  return res?.data;
};

// DELETE /api/documents/:employeeId/:documentType/permanent
export const hardDeleteDocument = async (employeeId, documentType) => {
  const res = await axiosInstance.delete(DOCUMENTS.PERMANENT_DELETE(employeeId, documentType));
  return res?.data;
};
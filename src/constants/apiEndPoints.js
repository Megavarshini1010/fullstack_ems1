export const API_ENDPOINTS = {
  /* ================= AUTH ================= */

  AUTH: {
    LOGIN: "/api/auth/login",
    REGISTER: "/api/auth/register",
    LOGOUT: "/api/auth/logout",
  },

  /* ================= DEPARTMENTS ================= */

  DEPARTMENTS: {
    BASE: "/api/departments",

    GET_ALL: "/api/departments",

    GET_BY_ID: (id) =>
      `/api/departments/${id}`,

    CREATE: "/api/departments",

    UPDATE: (id) =>
      `/api/departments/${id}`,

    DELETE: (id) =>
      `/api/departments/${id}`,

    EMPLOYEE_COUNT: (id) =>
      `/api/departments/${id}/employee-count`,
  },

  /* ================= EMPLOYEES ================= */

  EMPLOYEES: {
    BASE: "/api/employees",

    GET_ALL: "/api/employees",

    GET_BY_ID: (id) =>
      `/api/employees/${id}`,

    CREATE: "/api/employees",

    UPDATE: (id) =>
      `/api/employees/${id}`,

    DELETE: (id) =>
      `/api/employees/${id}`,

    DELETE_PERMANENT: (id) =>
      `/api/employees/${id}/permanent`,

    UPDATE_STATUS: (id) =>
      `/api/employees/${id}/status`,

    UPDATE_SALARY: (id) =>
      `/api/employees/${id}/salary`,
  },

  /* ================= ROLES ================= */

  ROLES: {
    BASE: "/api/roles",

    GET_ALL: "/api/roles",

    GET_BY_ID: (id) =>
      `/api/roles/${id}`,

    CREATE: "/api/roles",

    UPDATE: (id) =>
      `/api/roles/${id}`,

    DELETE: (id) =>
      `/api/roles/${id}`,

    EMPLOYEE_COUNT: (id) =>
      `/api/roles/${id}/employee-count`,

    BY_DEPARTMENT: (departmentId) =>
      `/api/roles/department/${departmentId}`,
  },

  /* ================= DOCUMENTS ================= */

  DOCUMENTS: {
    BASE: "/api/documents",

    CREATE: "/api/documents",

    GET_EMPLOYEE_DOCUMENTS: (employeeId) =>
      `/api/documents/employee/${employeeId}`,

    GET_DOCUMENT_BY_TYPE: (
      employeeId,
      documentType
    ) =>
      `/api/documents/employee/${employeeId}/${documentType}`,

    DOWNLOAD_DOCUMENT: (employeeId) =>
      `/api/documents/employee/${employeeId}/download`,

    UPDATE: (employeeId, documentType) =>
      `/api/documents/${employeeId}/${documentType}`,

    DELETE: (employeeId, documentType) =>
      `/api/documents/${employeeId}/${documentType}`,

    DELETE_PERMANENT: (
      employeeId,
      documentType
    ) =>
      `/api/documents/${employeeId}/${documentType}/permanent`,
  },

  /* ================= HIERARCHY ================= */

  HIERARCHY: {
    BASE: "/api/v1/hierarchy",

    GET_TOP_LEVEL:
      "/api/v1/hierarchy/top-level",

    GET_BY_ID: (id) =>
      `/api/v1/hierarchy/${id}`,

    CREATE: "/api/v1/hierarchy",

    UPDATE: (id) =>
      `/api/v1/hierarchy/${id}`,

    DELETE: (id) =>
      `/api/v1/hierarchy/${id}`,

    GET_TREE: (managerId) =>
      `/api/v1/hierarchy/tree/${managerId}`,

    GET_SUBORDINATES: (managerId) =>
      `/api/v1/hierarchy/subordinates/${managerId}`,

    GET_EMPLOYEE_HIERARCHY: (employeeId) =>
      `/api/v1/hierarchy/employee/${employeeId}`,
  },
};
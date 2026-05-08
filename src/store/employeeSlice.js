// ─────────────────────────────────────────────
//  store/employeeSlice.js
//  Pagination-based (no infinite scroll)
// ─────────────────────────────────────────────
import { createSlice } from "@reduxjs/toolkit";

const EMPTY_FILTER = { departmentId: "", roleId: "" };

const employeeSlice = createSlice({
  name: "employees",
  initialState: {
    rows:        [],
    loading:     false,
    totalPages:  0,
    totalElements: 0,
    currentPage: 0,
    pageSize:    10,

    // Search / filter
    searchInput:  "",
    sortDir:      "",
    filters:      EMPTY_FILTER,
    statusFilter: "",
    filterAnchor: null,

    // Dialog / page state
    showAddPage:  false,
    editData:     null,
    viewEmp:      null,   // employee object shown in View modal
    docEmp:       null,
    deleteTarget: null,
    delLoading:   false,
  },

  reducers: {
    // ── Data ──────────────────────────────────
    setEmployees(state, action) {
      state.rows = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setPagination(state, action) {
      state.totalPages    = action.payload.totalPages;
      state.totalElements = action.payload.totalElements;
    },
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
    setPageSize(state, action) {
      state.pageSize    = action.payload;
      state.currentPage = 0;
    },

    // ── Filters / Search ──────────────────────
    setSearchInput(state, action) {
      state.searchInput  = action.payload;
      state.currentPage  = 0;
    },
    setSortDir(state, action) {
      state.sortDir     = action.payload;
      state.currentPage = 0;
    },
    setFilters(state, action) {
      state.filters     = action.payload;
      state.currentPage = 0;
    },
    setStatusFilter(state, action) {
      state.statusFilter = action.payload;
      state.currentPage  = 0;
    },
    setFilterAnchor(state, action) {
      state.filterAnchor = action.payload;
    },

    // ── UI / Dialogs ──────────────────────────
    openAddPage(state) {
      state.showAddPage = true;
      state.editData    = null;
    },
    openEditPage(state, action) {
      state.showAddPage = true;
      state.editData    = action.payload;
    },
    closeAddPage(state) {
      state.showAddPage = false;
      state.editData    = null;
    },
    setViewEmp(state, action) {
      state.viewEmp = action.payload;
    },
    setDocEmp(state, action) {
      state.docEmp = action.payload;
    },
    setDeleteTarget(state, action) {
      state.deleteTarget = action.payload;
    },
    setDelLoading(state, action) {
      state.delLoading = action.payload;
    },

    // ── Inline update after deactivate ────────
    deactivateEmployeeInList(state, action) {
      const emp = state.rows.find((e) => e.id === action.payload);
      if (emp) emp.status = "INACTIVE";
    },
  },
});

export const {
  setEmployees, setLoading, setPagination,
  setCurrentPage, setPageSize,
  setSearchInput, setSortDir, setFilters, setStatusFilter, setFilterAnchor,
  openAddPage, openEditPage, closeAddPage,
  setViewEmp, setDocEmp, setDeleteTarget, setDelLoading,
  deactivateEmployeeInList,
} = employeeSlice.actions;

export default employeeSlice.reducer;

// ── Selectors ─────────────────────────────────
export const selectEmployees       = (s) => s.employees.rows;
export const selectEmpLoading      = (s) => s.employees.loading;
export const selectTotalPages      = (s) => s.employees.totalPages;
export const selectTotalElements   = (s) => s.employees.totalElements;
export const selectCurrentPage     = (s) => s.employees.currentPage;
export const selectPageSize        = (s) => s.employees.pageSize;
export const selectSearchInput     = (s) => s.employees.searchInput;
export const selectSortDir         = (s) => s.employees.sortDir;
export const selectFilters         = (s) => s.employees.filters;
export const selectStatusFilter    = (s) => s.employees.statusFilter;
export const selectFilterAnchor    = (s) => s.employees.filterAnchor;
export const selectShowAddPage     = (s) => s.employees.showAddPage;
export const selectEditData        = (s) => s.employees.editData;
export const selectViewEmp         = (s) => s.employees.viewEmp;
export const selectDocEmp          = (s) => s.employees.docEmp;
export const selectDeleteTarget    = (s) => s.employees.deleteTarget;
export const selectDelLoading      = (s) => s.employees.delLoading;
export const selectActiveFilterCount = (s) => {
  const { departmentId, roleId } = s.employees.filters;
  return [departmentId, roleId].filter(Boolean).length;
};
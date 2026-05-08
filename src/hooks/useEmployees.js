// ─────────────────────────────────────────────
//  hooks/useEmployees.js
//  Pagination-based employee list hook
//  Replaces infinite-scroll with page controls
// ─────────────────────────────────────────────
import { useEffect, useCallback, useRef } from "react";
import { useDispatch, useSelector }       from "react-redux";

import { getAllEmployees } from "../service/employeeService";
import { updateStatus }    from "../service/employeeService";
import { getDepartments }  from "../service/departmentService";
import { getRoles }        from "../service/roleService";
import { showToast }       from "../utils/toastUtils";
import { setDepartments }  from "../store/departmentSlice";
import { setRoles }        from "../store/roleSlice";
import { selectDepartments } from "../store/departmentSlice";
import { selectRoles }       from "../store/roleSlice";

import {
  setEmployees, setLoading, setPagination,
  setCurrentPage, setPageSize,
  setSearchInput, setSortDir, setFilters, setStatusFilter, setFilterAnchor,
  openAddPage, openEditPage, closeAddPage,
  setViewEmp, setDocEmp, setDeleteTarget, setDelLoading,
  deactivateEmployeeInList,
  selectEmployees, selectEmpLoading,
  selectTotalPages, selectTotalElements, selectCurrentPage, selectPageSize,
  selectSearchInput, selectSortDir, selectFilters, selectStatusFilter,
  selectFilterAnchor, selectShowAddPage, selectEditData,
  selectViewEmp, selectDocEmp, selectDeleteTarget, selectDelLoading,
  selectActiveFilterCount,
} from "../store/employeeSlice";

const EMPTY_FILTER = { departmentId: "", roleId: "" };
const DEBOUNCE_MS  = 380;

export const useEmployees = () => {
  const dispatch = useDispatch();

  // ── Redux state ────────────────────────────
  const employees      = useSelector(selectEmployees);
  const loading        = useSelector(selectEmpLoading);
  const totalPages     = useSelector(selectTotalPages);
  const totalElements  = useSelector(selectTotalElements);
  const currentPage    = useSelector(selectCurrentPage);
  const pageSize       = useSelector(selectPageSize);
  const searchInput    = useSelector(selectSearchInput);
  const sortDir        = useSelector(selectSortDir);
  const filters        = useSelector(selectFilters);
  const statusFilter   = useSelector(selectStatusFilter);
  const filterAnchor   = useSelector(selectFilterAnchor);
  const showAddPage    = useSelector(selectShowAddPage);
  const editData       = useSelector(selectEditData);
  const viewEmp        = useSelector(selectViewEmp);
  const docEmp         = useSelector(selectDocEmp);
  const deleteTarget   = useSelector(selectDeleteTarget);
  const delLoading     = useSelector(selectDelLoading);
  const activeFilterCount = useSelector(selectActiveFilterCount);
  const departments    = useSelector(selectDepartments);
  const roles          = useSelector(selectRoles);

  // ── Debounce ref ───────────────────────────
  const debounceRef = useRef(null);

  // ── Fetch page ─────────────────────────────
  const fetchPage = useCallback(
    async (page, keyword, status, filter, sort, size) => {
      dispatch(setLoading(true));
      try {
        const result = await getAllEmployees({
          keyword:      keyword,
          departmentId: filter.departmentId || undefined,
          roleId:       filter.roleId       || undefined,
          status:       status              || undefined,
          page,
          size,
          sortBy:  sort ? "employeeName" : undefined,
          sortDir: sort || undefined,
        });
        dispatch(setEmployees(result?.content ?? []));
        dispatch(setPagination({
          totalPages:    result?.totalPages    ?? 0,
          totalElements: result?.totalElements ?? 0,
        }));
      } catch {
        showToast("error", "Failed to fetch employees");
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch]
  );

  // ── Load dropdowns once ────────────────────
  useEffect(() => {
    if (!departments.length) {
      getDepartments()
        .then((d) => dispatch(setDepartments(d)))
        .catch(() => {});
    }
    if (!roles.length) {
      getRoles()
        .then((r) => dispatch(setRoles(r)))
        .catch(() => {});
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Re-fetch when page / filters change ────
  useEffect(() => {
    fetchPage(currentPage, searchInput, statusFilter, filters, sortDir, pageSize);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, statusFilter, filters, sortDir, pageSize]);

  // ── Debounced search ───────────────────────
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchPage(0, searchInput, statusFilter, filters, sortDir, pageSize);
      if (currentPage !== 0) dispatch(setCurrentPage(0));
    }, DEBOUNCE_MS);
    return () => clearTimeout(debounceRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  // ── Handlers ──────────────────────────────
  const handleSearchChange = (e) => dispatch(setSearchInput(e.target.value));
  const clearSearch        = ()  => dispatch(setSearchInput(""));

  const cycleSortDir = () => {
    const next = sortDir === "" ? "asc" : sortDir === "asc" ? "desc" : "";
    dispatch(setSortDir(next));
  };

  const handlePageChange = (_, newPage) => dispatch(setCurrentPage(newPage - 1));
  const handlePageSizeChange = (newSize) => dispatch(setPageSize(newSize));

  const handleDeactivate = async () => {
    if (!deleteTarget) return;
    dispatch(setDelLoading(true));
    try {
      await updateStatus(deleteTarget.id, "INACTIVE");
      dispatch(deactivateEmployeeInList(deleteTarget.id));
      showToast("success", `${deleteTarget.employeeName} deactivated`);
      dispatch(setDeleteTarget(null));
      // Refresh current page
      fetchPage(currentPage, searchInput, statusFilter, filters, sortDir, pageSize);
    } catch (e) {
      showToast("error", e?.response?.data?.message || "Deactivation failed");
    } finally {
      dispatch(setDelLoading(false));
    }
  };

  const handleAddClose = (refreshed) => {
    dispatch(closeAddPage());
    if (refreshed) {
      fetchPage(currentPage, searchInput, statusFilter, filters, sortDir, pageSize);
    }
  };

  return {
    // data
    employees, loading, totalPages, totalElements, currentPage, pageSize,
    // search / filter
    searchInput, sortDir, filters, filterAnchor, statusFilter, activeFilterCount,
    // dispatchers
    setFilterAnchor: (v) => dispatch(setFilterAnchor(v)),
    setFilters:      (v) => dispatch(setFilters(v)),
    setStatusFilter: (v) => dispatch(setStatusFilter(v)),
    handleSearchChange, clearSearch, cycleSortDir,
    handlePageChange, handlePageSizeChange,
    // dropdowns
    departments, roles,
    // page / dialog state
    showAddPage, editData, viewEmp, docEmp, deleteTarget, delLoading,
    openAddPage:   () => dispatch(openAddPage()),
    openEditPage:  (emp) => dispatch(openEditPage(emp)),
    closeAddPage:  handleAddClose,
    setViewEmp:    (v) => dispatch(setViewEmp(v)),
    setDocEmp:     (v) => dispatch(setDocEmp(v)),
    setDeleteTarget: (v) => dispatch(setDeleteTarget(v)),
    handleDeactivate,
  };
};
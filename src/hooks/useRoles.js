// ─────────────────────────────────────────────
//  hooks/useRoles.js
//  All role CRUD logic — page stays pure UI
// ─────────────────────────────────────────────
import { useState, useEffect, useCallback, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setRoles, setLoading, selectRoles, selectRoleLoading } from "../store/roleSlice";
import {
  getRoles, addRole, updateRole, deleteRole, getRoleEmployeeCount,
} from "../service/roleService";
import { getDepartments } from "../service/departmentService";
import { showToast } from "../utils/toastUtils";
import { validateRole, ROLE_NAME_REGEX } from "../utils/roleUtils";

const PAGE_SIZE = 15;

export const useRoles = () => {
  const dispatch = useDispatch();
  const rows     = useSelector(selectRoles);
  const loading  = useSelector(selectRoleLoading);

  const [depts,        setDepts]        = useState([]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const sentinelRef = useRef(null);

  // ── Add ──
  const [addOpen,     setAddOpen]     = useState(false);
  const [addRoleName, setAddRoleName] = useState("");
  const [addDeptId,   setAddDeptId]   = useState("");
  const [addSaving,   setAddSaving]   = useState(false);

  // ── Edit ──
  const [editRow,         setEditRow]         = useState(null);
  const [originalEdit,    setOriginalEdit]    = useState(null);
  const [editSaving,      setEditSaving]      = useState(false);
  const [editConfirmOpen, setEditConfirmOpen] = useState(false);
  const [pendingEdit,     setPendingEdit]     = useState(null);

  // ── Delete ──
  const [delId,      setDelId]      = useState(null);
  const [delLoading, setDelLoading] = useState(false);

  // ── Fetch ──────────────────────────────────────────────────────────────────
  const fetchRoles = useCallback(async () => {
    try {
      dispatch(setLoading(true));
      const data = await getRoles();
      dispatch(setRoles(data));
      setVisibleCount(PAGE_SIZE);
    } catch {
      showToast("error", "Failed to load roles");
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  const fetchDepts = useCallback(async () => {
    try {
      setDepts(await getDepartments());
    } catch { /* silent */ }
  }, []);

  useEffect(() => { fetchRoles(); fetchDepts(); }, [fetchRoles, fetchDepts]);

  // ── Infinite scroll ────────────────────────────────────────────────────────
  useEffect(() => {
    if (!sentinelRef.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting)
          setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, rows.length));
      },
      { threshold: 0.1 }
    );
    obs.observe(sentinelRef.current);
    return () => obs.disconnect();
  }, [rows.length]);

  const visibleRows = rows.slice(0, visibleCount);

  // ── Input guards ───────────────────────────────────────────────────────────
  const onAddRoleNameChange = (e) => {
    const v = e.target.value;
    if (v && !ROLE_NAME_REGEX.test(v)) return;
    setAddRoleName(v);
  };
  const onEditRoleNameChange = (e) => {
    const v = e.target.value;
    if (v && !ROLE_NAME_REGEX.test(v)) return;
    setEditRow((p) => ({ ...p, roleName: v }));
  };

  const isEditChanged = () => {
    if (!editRow || !originalEdit) return false;
    return (
      editRow.roleName.trim() !== originalEdit.roleName ||
      String(editRow.departmentId) !== String(originalEdit.departmentId)
    );
  };

  const getDeptName = (id) =>
    depts.find((d) => d.id === id)?.departmentName || "";

  // ── Add ────────────────────────────────────────────────────────────────────
  const handleAdd = async () => {
    if (!validateRole(addRoleName, addDeptId)) return;
    const isDup = rows.some(
      (r) => r.roleName?.toLowerCase() === addRoleName.trim().toLowerCase()
          && r.departmentId === addDeptId
    );
    if (isDup) {
      showToast("warning", `Role "${addRoleName.trim()}" already exists in this department`);
      return;
    }
    try {
      setAddSaving(true);
      await addRole({ roleName: addRoleName.trim(), departmentId: addDeptId });
      showToast("success", `Role "${addRoleName.trim()}" added successfully`);
      closeAddDialog();
      fetchRoles();
    } catch (e) {
      showToast("error", e?.response?.data?.message || "Failed to add role");
    } finally { setAddSaving(false); }
  };

  const openAddDialog  = () => setAddOpen(true);
  const closeAddDialog = () => { setAddOpen(false); setAddRoleName(""); setAddDeptId(""); };

  // ── Edit step 1 ────────────────────────────────────────────────────────────
  const handleEditClick = async () => {
    if (!validateRole(editRow.roleName, editRow.departmentId)) return;
    if (!isEditChanged()) { showToast("info", "No changes detected"); return; }
    try {
      const count = await getRoleEmployeeCount(editRow.id);
      setPendingEdit({ id: editRow.id, roleName: editRow.roleName.trim(), departmentId: editRow.departmentId, count });
      setEditConfirmOpen(true);
    } catch {
      setPendingEdit({ id: editRow.id, roleName: editRow.roleName.trim(), departmentId: editRow.departmentId, count: 0 });
      setEditConfirmOpen(true);
    }
  };

  // ── Edit step 2 ────────────────────────────────────────────────────────────
  const handleUpdateConfirmed = async () => {
    try {
      setEditSaving(true);
      await updateRole(pendingEdit.id, { roleName: pendingEdit.roleName, departmentId: pendingEdit.departmentId });
      showToast("success", `Role updated to "${pendingEdit.roleName}" — employee records synced`);
      setEditRow(null); setOriginalEdit(null);
      setEditConfirmOpen(false); setPendingEdit(null);
      fetchRoles();
    } catch (e) {
      showToast("error", e?.response?.data?.message || "Update failed");
    } finally { setEditSaving(false); }
  };

  const openEditDialog  = (role) => { setEditRow({ ...role }); setOriginalEdit({ ...role }); };
  const closeEditDialog = () => { setEditRow(null); setOriginalEdit(null); };

  // ── Delete ─────────────────────────────────────────────────────────────────
  const handleDelete = async () => {
    try {
      setDelLoading(true);
      await deleteRole(delId);
      showToast("success", "Role deleted successfully");
      setDelId(null);
      fetchRoles();
    } catch (e) {
      showToast("error", e?.response?.data?.message || "Delete failed");
      setDelId(null);
    } finally { setDelLoading(false); }
  };

  const openDeleteDialog  = (id) => setDelId(id);
  const closeDeleteDialog = () => setDelId(null);

  return {
    // data
    rows, visibleRows, loading, depts,
    visibleCount, sentinelRef,
    // add
    addOpen, addRoleName, addDeptId, addSaving,
    openAddDialog, closeAddDialog, handleAdd,
    onAddRoleNameChange, setAddDeptId,
    // edit
    editRow, editSaving, editConfirmOpen, pendingEdit,
    originalEdit, isEditChanged, getDeptName,
    openEditDialog, closeEditDialog, handleEditClick,
    handleUpdateConfirmed, onEditRoleNameChange,
    setEditRow, setEditConfirmOpen,
    // delete
    delId, delLoading,
    openDeleteDialog, closeDeleteDialog, handleDelete,
  };
};
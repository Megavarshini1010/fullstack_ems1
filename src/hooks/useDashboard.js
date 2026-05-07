// ─────────────────────────────────────────────
//  hooks/useDepartments.js
//  All department CRUD logic — page stays pure UI
// ─────────────────────────────────────────────
import { useState, useEffect, useCallback, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setDepartments, setLoading, selectDepartments, selectDeptLoading } from "../store/departmentSlice";
import {
  getDepartments,
  addDepartment,
  updateDepartment,
  deleteDepartment,
  getDepartmentEmployeeCount,
} from "../services/departmentService";
import { showToast } from "../utils/toastUtils";
import { validateDeptName, LETTERS_ONLY } from "../utils/departmentUtils";

const PAGE_SIZE = 15;

export const useDepartments = () => {
  const dispatch  = useDispatch();
  const rows      = useSelector(selectDepartments);
  const loading   = useSelector(selectDeptLoading);

  // infinite scroll
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const sentinelRef = useRef(null);

  // ── Add ──
  const [addOpen,   setAddOpen]   = useState(false);
  const [addName,   setAddName]   = useState("");
  const [addSaving, setAddSaving] = useState(false);

  // ── Edit ──
  const [editRow,         setEditRow]         = useState(null);
  const [editSaving,      setEditSaving]      = useState(false);
  const [editConfirmOpen, setEditConfirmOpen] = useState(false);
  const [pendingEdit,     setPendingEdit]     = useState(null);

  // ── Delete ──
  const [delId,      setDelId]      = useState(null);
  const [delLoading, setDelLoading] = useState(false);

  // ── Fetch ──────────────────────────────────────────────────────────────────
  const fetchDepts = useCallback(async () => {
    try {
      dispatch(setLoading(true));
      const data = await getDepartments();
      dispatch(setDepartments(data));
      setVisibleCount(PAGE_SIZE);
    } catch {
      showToast("error", "Failed to load departments");
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  useEffect(() => { fetchDepts(); }, [fetchDepts]);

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
  const onAddNameChange  = (e) => { const v = e.target.value; if (v && !LETTERS_ONLY.test(v)) return; setAddName(v); };
  const onEditNameChange = (e) => { const v = e.target.value; if (v && !LETTERS_ONLY.test(v)) return; setEditRow((p) => ({ ...p, departmentName: v })); };

  // ── Add ────────────────────────────────────────────────────────────────────
  const handleAdd = async () => {
    if (!validateDeptName(addName)) return;
    if (rows.some((d) => d.departmentName.toLowerCase() === addName.trim().toLowerCase())) {
      showToast("warning", `"${addName.trim()}" department already exists`);
      return;
    }
    try {
      setAddSaving(true);
      await addDepartment({ departmentName: addName.trim() });
      showToast("success", `Department "${addName.trim()}" added successfully`);
      setAddName("");
      setAddOpen(false);
      fetchDepts();
    } catch (e) {
      showToast("error", e?.response?.data?.message || "Failed to add department");
    } finally { setAddSaving(false); }
  };

  const openAddDialog  = () => setAddOpen(true);
  const closeAddDialog = () => { setAddOpen(false); setAddName(""); };

  // ── Edit step 1 ────────────────────────────────────────────────────────────
  const handleEditClick = async () => {
    if (!validateDeptName(editRow.departmentName)) return;
    try {
      const count = await getDepartmentEmployeeCount(editRow.id);
      setPendingEdit({ id: editRow.id, name: editRow.departmentName.trim(), count });
      setEditConfirmOpen(true);
    } catch {
      setPendingEdit({ id: editRow.id, name: editRow.departmentName.trim(), count: 0 });
      setEditConfirmOpen(true);
    }
  };

  // ── Edit step 2 ────────────────────────────────────────────────────────────
  const handleUpdateConfirmed = async () => {
    try {
      setEditSaving(true);
      await updateDepartment(pendingEdit.id, { departmentName: pendingEdit.name });
      showToast("success", `Department updated to "${pendingEdit.name}" — employee records synced`);
      setEditRow(null);
      setEditConfirmOpen(false);
      setPendingEdit(null);
      fetchDepts();
    } catch (e) {
      showToast("error", e?.response?.data?.message || "Update failed");
    } finally { setEditSaving(false); }
  };

  const openEditDialog  = (dept) => setEditRow({ ...dept });
  const closeEditDialog = () => setEditRow(null);

  // ── Delete ─────────────────────────────────────────────────────────────────
  const handleDelete = async () => {
    try {
      setDelLoading(true);
      await deleteDepartment(delId);
      showToast("success", "Department deleted successfully");
      setDelId(null);
      fetchDepts();
    } catch (e) {
      showToast("error", e?.response?.data?.message || "Delete failed");
      setDelId(null);
    } finally { setDelLoading(false); }
  };

  const openDeleteDialog  = (id) => setDelId(id);
  const closeDeleteDialog = () => setDelId(null);

  return {
    // data
    rows, visibleRows, loading,
    visibleCount, sentinelRef,
    // add
    addOpen, addName, addSaving,
    openAddDialog, closeAddDialog, handleAdd, onAddNameChange,
    // edit
    editRow, editSaving, editConfirmOpen, pendingEdit,
    openEditDialog, closeEditDialog, handleEditClick,
    handleUpdateConfirmed, onEditNameChange,
    setEditConfirmOpen,
    // delete
    delId, delLoading,
    openDeleteDialog, closeDeleteDialog, handleDelete,
  };
};
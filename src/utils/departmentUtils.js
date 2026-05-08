// ─────────────────────────────────────────────
//  utils/departmentUtils.js
// ─────────────────────────────────────────────
import { showToast } from "./toastUtils";

export const LETTERS_ONLY = /^[a-zA-Z\s]+$/;

export const validateDeptName = (value) => {
  if (!value.trim()) {
    showToast("error", "Department name is required");
    return false;
  }
  if (!LETTERS_ONLY.test(value.trim())) {
    showToast("error", "Letters only — no numbers or symbols allowed");
    return false;
  }
  return true;
};

export const formatDateTime = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", hour12: true,
  });
};

export const formatDeptId = (id) =>
  id ? `D_${id.slice(-4).toUpperCase()}` : "—";
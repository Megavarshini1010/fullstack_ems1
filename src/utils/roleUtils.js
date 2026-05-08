// ─────────────────────────────────────────────
//  utils/roleUtils.js
// ─────────────────────────────────────────────
import { showToast } from "./toastUtils";

export const ROLE_NAME_REGEX = /^[a-zA-Z\s]+$/;

export const validateRole = (name, deptId) => {
  if (!name.trim()) {
    showToast("error", "Role name is required");
    return false;
  }
  if (name.trim().length < 2) {
    showToast("error", "Role name must be at least 2 characters");
    return false;
  }
  if (!ROLE_NAME_REGEX.test(name.trim())) {
    showToast("error", "Letters and spaces only — no numbers or symbols");
    return false;
  }
  if (!deptId) {
    showToast("error", "Please select a department");
    return false;
  }
  return true;
};

export const formatDateTime = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", hour12: true,
  });
};

export const formatRoleId = (id) =>
  id ? `R_${id.slice(-4).toUpperCase()}` : "—";
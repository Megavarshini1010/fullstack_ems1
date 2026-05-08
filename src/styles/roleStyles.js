// ─────────────────────────────────────────────
//  styles/roleStyles.js
//  All MUI sx styles for Roles page, table, and dialogs
// ─────────────────────────────────────────────

// ── Page ─────────────────────────────────────
export const rolePageWrapperSx = {
  minHeight: "100vh",
  bgcolor: "#FFF7ED",
  mx: -3, mt: -3, px: 3, pt: 3, pb: 4,
};

export const roleAddBtnRowSx = {
  display: "flex",
  justifyContent: "flex-end",
  mb: 2,
};

export const roleAddBtnSx = {
  bgcolor: "#ff7b00",
  color: "#ffffff",
  fontWeight: 700,
  borderRadius: 2,
  px: 2.5,
  boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
  background: "#ff9100 !important",
  fontSize: "0.82rem",
  "&:hover": { bgcolor: "#fa8500 !important" },
};

// ── Table ─────────────────────────────────────
export const roleTablePaperSx = {
  borderRadius: 3,
  overflow: "hidden",
  border: "1px solid #fed7aa",
  boxShadow: "0 2px 12px rgba(234,88,12,0.08)",
  width: "100%",
};

export const roleTableContainerSx = {
  maxHeight: 520,
  overflowY: "auto",
  overflowX: "auto",
};

export const roleTableSx = {
  minWidth: 700,
  borderCollapse: "collapse",
};

// Base style shared by all header cells
export const roleHeadCellBaseSx = {
  color: "#fff",
  fontWeight: 700,
  fontSize: "0.75rem",
  letterSpacing: "0.07em",
  textTransform: "uppercase",
  py: "13px",
  px: 2,
  position: "sticky",
  top: 0,
  zIndex: 2,
  whiteSpace: "nowrap",
  bgcolor: "#f97316",
};

export const roleHeadCellIdSx = {
  ...roleHeadCellBaseSx,
  width: 110,
};

export const roleHeadCellDeptSx = {
  ...roleHeadCellBaseSx,
  width: 180,
  maxWidth: 180,
};

export const roleHeadCellNameSx = {
  ...roleHeadCellBaseSx,
  width: 180,
  maxWidth: 180,
};

export const roleHeadCellDateSx = {
  ...roleHeadCellBaseSx,
  width: 170,
};

export const roleHeadCellActionsSx = {
  ...roleHeadCellBaseSx,
  width: 90,
  textAlign: "center",
};

export const roleRowSx = (idx) => ({
  bgcolor: idx % 2 === 0 ? "#fff" : "#FFF7ED",
  transition: "background 0.15s",
  "&:hover": { bgcolor: "#FFEDD5" },
});

export const roleIdChipSx = {
  bgcolor: "#FFF7ED",
  color: "#ea580c",
  fontWeight: 700,
  fontSize: "0.72rem",
  height: 22,
  border: "1px solid #fdba74",
  "& .MuiChip-label": { px: "8px" },
};

export const roleDeptCellSx = {
  px: 2,
  py: "10px",
  fontSize: "0.85rem",
  color: "#57534e",
  width: 180,
  maxWidth: 180,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

export const roleNameCellSx = {
  px: 2,
  py: "10px",
  fontWeight: 600,
  color: "#1C1917",
  fontSize: "0.88rem",
  width: 180,
  maxWidth: 180,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

export const roleDateCellSx = {
  px: 2,
  py: "10px",
  fontSize: "0.8rem",
  color: "#57534e",
  whiteSpace: "nowrap",
};

export const roleActionCellSx = {
  px: 2,
  py: "10px",
  textAlign: "center",
};

export const roleActionBoxSx = {
  display: "flex",
  gap: 0.5,
  justifyContent: "center",
};

export const roleEditBtnSx = {
  bgcolor: "#fff7ed",
  color: "#ea580c",
  width: 30,
  height: 30,
  "&:hover": { bgcolor: "#fdba74" },
};

export const roleDeleteBtnSx = {
  bgcolor: "#fef2f2",
  color: "#dc2626",
  width: 30,
  height: 30,
  "&:hover": { bgcolor: "#fecaca" },
};

export const roleEmptyCellSx = {
  textAlign: "center",
  py: 7,
};

export const roleEmptyIconSx = {
  fontSize: 40,
  color: "#fdba74",
  mb: 1,
  display: "block",
  mx: "auto",
};

export const roleEmptyTextSx = {
  color: "#a8a29e",
  fontWeight: 500,
};

export const roleSentinelCellSx = {
  py: 1.5,
  textAlign: "center",
};

export const roleSentinelBoxSx = {
  display: "flex",
  justifyContent: "center",
  gap: 0.8,
};

export const roleBounceDotSx = (i) => ({
  width: 6,
  height: 6,
  borderRadius: "50%",
  bgcolor: "#fdba74",
  animation: "bounce 1.2s infinite",
  animationDelay: `${i * 0.2}s`,
  "@keyframes bounce": {
    "0%,80%,100%": { transform: "scale(0.8)", opacity: 0.5 },
    "40%": { transform: "scale(1.2)", opacity: 1 },
  },
});

// ── Dialogs ───────────────────────────────────
export const roleBackdropSx = {
  backdropFilter: "blur(6px)",
  bgcolor: "rgba(0,0,0,0.35)",
};

export const roleDialogContentSx = {
  pt: "20px !important",
  px: 3,
  bgcolor: "#fffaf5",
};

export const roleDialogLabelSx = {
  color: "#9a3412",
  fontWeight: 600,
  mb: 1,
  display: "block",
};

export const roleDialogActionsSx = {
  px: 3,
  pb: 3,
  gap: 1,
  bgcolor: "#fffaf5",
};

export const roleCancelBtnSx = {
  color: "#6b7280",
  borderRadius: 2,
  fontWeight: 600,
};

export const rolePrimaryBtnSx = {
  px: 3,
  borderRadius: 2,
  fontWeight: 700,
};

export const roleSelectHintBoxSx = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  p: 1.5,
  bgcolor: "#fff7ed",
  borderRadius: 2,
  border: "1px dashed #fdba74",
};

export const roleHelperTextSx = {
  color: "#fb923c",
  fontSize: "0.72rem",
  mt: 0.5,
};

// ── Edit Confirm Dialog ───────────────────────
export const roleConfirmWarningBoxSx = {
  display: "flex",
  gap: 1.5,
  alignItems: "flex-start",
};

export const roleConfirmWarningIconSx = {
  color: "#f97316",
  fontSize: 26,
  mt: 0.3,
  flexShrink: 0,
};

export const roleConfirmTitleSx = {
  fontWeight: 700,
  color: "#9a3412",
  mb: 0.5,
};

export const roleConfirmBodySx = {
  fontSize: "0.86rem",
  color: "#44403c",
};

export const roleConfirmNoEmpSx = {
  color: "#44403c",
  fontSize: "0.9rem",
};
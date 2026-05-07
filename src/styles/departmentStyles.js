// ─────────────────────────────────────────────
//  styles/departmentStyles.js
//  All MUI sx styles for Departments page, table, and dialogs
// ─────────────────────────────────────────────

// ── Page ─────────────────────────────────────
export const deptPageWrapperSx = {
  minHeight: "100vh",
  bgcolor: "#FFF7ED",
  mx: -3, mt: -3, px: 3, pt: 3, pb: 4,
};

export const deptAddBtnRowSx = {
  display: "flex",
  justifyContent: "flex-end",
  mb: 2,
};

export const deptAddBtnSx = {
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
export const deptTablePaperSx = {
  borderRadius: 3,
  overflow: "hidden",
  border: "1px solid #fed7aa",
  boxShadow: "0 2px 12px rgba(234,88,12,0.08)",
  width: "100%",
};

export const deptTableContainerSx = {
  maxHeight: 520,
  overflowY: "auto",
  overflowX: "auto",
};

export const deptTableSx = {
  minWidth: 640,
  borderCollapse: "collapse",
};

// Base style shared by all header cells
export const deptHeadCellBaseSx = {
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
};

export const deptHeadCellIdSx = {
  ...deptHeadCellBaseSx,
  background: "linear-gradient(90deg,#c2410c,#d95b14)",
  width: 110,
};

export const deptHeadCellDefaultSx = {
  ...deptHeadCellBaseSx,
  background: "linear-gradient(90deg,#ea580c,#f97316)",
};

export const deptHeadCellDateSx = {
  ...deptHeadCellBaseSx,
  background: "linear-gradient(90deg,#ea580c,#f97316)",
  width: 170,
};

export const deptHeadCellActionsSx = {
  ...deptHeadCellBaseSx,
  background: "linear-gradient(90deg,#ea580c,#f97316)",
  width: 90,
  textAlign: "center",
};

export const deptRowSx = (idx) => ({
  bgcolor: idx % 2 === 0 ? "#fff" : "#FFF7ED",
  transition: "background 0.15s",
  "&:hover": { bgcolor: "#FFEDD5" },
});

export const deptCellBaseSx = {
  px: 2,
  py: "10px",
};

export const deptIdChipSx = {
  bgcolor: "#FFF7ED",
  color: "#ea580c",
  fontWeight: 700,
  fontSize: "0.72rem",
  height: 22,
  border: "1px solid #fdba74",
  "& .MuiChip-label": { px: "8px" },
};

export const deptNameCellSx = {
  px: 2,
  py: "10px",
  fontWeight: 600,
  color: "#1C1917",
  fontSize: "0.88rem",
  whiteSpace: "nowrap",
};

export const deptDateCellSx = {
  px: 2,
  py: "10px",
  fontSize: "0.8rem",
  color: "#57534e",
  whiteSpace: "nowrap",
};

export const deptActionCellSx = {
  px: 2,
  py: "10px",
  textAlign: "center",
};

export const deptActionBoxSx = {
  display: "flex",
  gap: 0.5,
  justifyContent: "center",
};

export const deptEditBtnSx = {
  bgcolor: "#fff7ed",
  color: "#ea580c",
  width: 30,
  height: 30,
  "&:hover": { bgcolor: "#fdba74" },
};

export const deptDeleteBtnSx = {
  bgcolor: "#fef2f2",
  color: "#dc2626",
  width: 30,
  height: 30,
  "&:hover": { bgcolor: "#fecaca" },
};

export const deptEmptyCellSx = {
  textAlign: "center",
  py: 7,
};

export const deptEmptyIconSx = {
  fontSize: 40,
  color: "#fdba74",
  mb: 1,
  display: "block",
  mx: "auto",
};

export const deptEmptyTextSx = {
  color: "#a8a29e",
  fontWeight: 500,
};

export const deptSentinelCellSx = {
  py: 1.5,
  textAlign: "center",
};

export const deptSentinelBoxSx = {
  display: "flex",
  justifyContent: "center",
  gap: 0.8,
};

export const deptBounceDotSx = (i) => ({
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

// ── Dialogs (shared by Add / Edit / EditConfirm) ──────────────────────────────
export const deptBackdropSx = {
  backdropFilter: "blur(6px)",
  bgcolor: "rgba(0,0,0,0.35)",
};

export const deptDialogContentSx = {
  pt: "20px !important",
  px: 3,
  bgcolor: "#fffaf5",
};

export const deptDialogLabelSx = {
  color: "#9a3412",
  fontWeight: 600,
  mb: 1,
  display: "block",
};

export const deptDialogActionsSx = {
  px: 3,
  pb: 3,
  gap: 1,
  bgcolor: "#fffaf5",
};

export const deptCancelBtnSx = {
  color: "#6b7280",
  borderRadius: 2,
  fontWeight: 600,
};

export const deptPrimaryBtnSx = {
  px: 3,
  borderRadius: 2,
  fontWeight: 700,
};

export const deptDeleteOutlinedBtnSx = {
  borderRadius: 2,
  fontWeight: 700,
  fontSize: "0.78rem",
  borderColor: "#dc2626",
  color: "#dc2626",
  "&:hover": { bgcolor: "#FEF2F2", borderColor: "#b91c1c" },
};

// ── Edit Confirm Dialog ───────────────────────
export const deptConfirmWarningBoxSx = {
  display: "flex",
  gap: 1.5,
  alignItems: "flex-start",
};

export const deptConfirmWarningIconSx = {
  color: "#f97316",
  fontSize: 26,
  mt: 0.3,
  flexShrink: 0,
};

export const deptConfirmTitleSx = {
  fontWeight: 700,
  color: "#9a3412",
  mb: 0.5,
};

export const deptConfirmBodySx = {
  fontSize: "0.86rem",
  color: "#44403c",
};

export const deptConfirmNoEmpSx = {
  color: "#44403c",
  fontSize: "0.9rem",
};
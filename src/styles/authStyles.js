import { keyframes } from "@mui/material/styles";

export const slideInUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export const textFieldSx = {
  "& label": { color: "#7C2D12", fontSize: "12px" },
  "& label.Mui-focused": { color: "#F97316" },
  "& .MuiOutlinedInput-root": {
    background: "rgba(255,255,255,0.9)",
    borderRadius: "10px",
    fontSize: "12px",
    height: "40px",
    "& fieldset": { borderColor: "#FED7AA", borderWidth: "1.5px" },
    "&:hover fieldset": { borderColor: "#F97316" },
    "&.Mui-focused fieldset": {
      borderColor: "#F97316",
      boxShadow: "0 0 10px rgba(249,115,22,0.15)",
    },
  },
  "& .MuiInputLabel-root": { fontSize: "12px", top: "-4px" },
  "& .MuiInputLabel-shrink": { top: "0px" },
  "& input[type='password']::-ms-reveal": { display: "none" },
  "& input[type='password']::-ms-clear": { display: "none" },
};

export const cardSx = {
  padding: "28px 32px",
  background: "rgba(255,255,255,0.85)",
  backdropFilter: "blur(19px)",
  WebkitBackdropFilter: "blur(19px)",
  borderRadius: "16px",
  border: "1px solid rgba(235,231,231,0.4)",
  boxShadow: "0 12px 40px rgba(124,45,18,0.1)",
  width: "100%",
};

export const loginButtonSx = {
  width: "100%",
  padding: "8px",
  background: "linear-gradient(135deg, #F97316, #EA580C)",
  color: "white",
  borderRadius: "10px",
  fontWeight: 700,
  letterSpacing: "1.5px",
  fontSize: "13px",
  boxShadow: "0 4px 15px rgba(249,115,22,0.35)",
  transition: "all 0.3s ease",
  "&:hover": {
    background: "linear-gradient(135deg, #FB923C, #F97316)",
    transform: "translateY(-2px)",
    boxShadow: "0 6px 20px rgba(249,115,22,0.45)",
  },
  "&.Mui-disabled": { background: "#FDBA74", color: "white" },
};
export const checkboxSx = {
  color: "#F97316",
  "&.Mui-checked": {
    color: "#F97316",
  },
};
export const dividerLineSx = {
  flex: 1,
  height: "1px",
  background: "linear-gradient(to right, transparent, #FDBA74, transparent)",
};
export const formWrapperSx = {
  display: "flex",
  flexDirection: "column",
  gap: 2,
};

export const rememberRowSx = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  mt: 1,
};

export const forgotTextSx = {
  color: "#EA580C",
  fontSize: "13px",
  cursor: "pointer",
  fontWeight: 500,
};

export const dividerRowSx = {
  display: "flex",
  alignItems: "center",
  gap: 2,
  my: 2,
};

export const socialRowSx = {
  display: "flex",
  gap: 2,
  mt: 2,
};

export const signUpTextSx = {
  textAlign: "center",
  mt: 2,
  fontSize: "13px",
  color: "#7C2D12",
};

export const signUpLinkSx = {
  color: "#EA580C",
  fontWeight: 700,
  cursor: "pointer",
};

export const headerBoxSx = {
  textAlign: "center",
  mb: 3,
};
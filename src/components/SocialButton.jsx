import { Button } from "@mui/material";

const SocialButton = ({ icon, label, hoverStyles }) => (
  <Button
    type="button"
    variant="outlined"
    fullWidth
    startIcon={icon}
    sx={{
      color: "#da8921",
      borderColor: "#e5e7eb",
      borderRadius: "10px",
      textTransform: "none",
      fontSize: "12px",
      padding: "7px",
      "&:hover": hoverStyles,
    }}
  >
    {label}
  </Button>
);

export default SocialButton;
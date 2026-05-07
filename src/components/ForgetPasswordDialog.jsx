// components/auth/ForgotPasswordDialog.jsx
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from "@mui/material";
import { useState } from "react";
import { toast } from "react-toastify";
import { textFieldSx } from "../styles/authStyles";
import { validateForgotPasswordForm } from "../utils/authValidation"; 

const ForgotPasswordDialog = ({ open, onClose }) => {
  const [email, setEmail] = useState("");

  const handleSend = () => {
    const { isValid, error } = validateForgotPasswordForm(email);
    if (!isValid) {
      toast.error(error);
      return;
    }
    // TODO: dispatch forgotPassword thunk
    toast.success("Reset link sent!");
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}
      PaperProps={{ sx: { borderRadius: "16px", border: "1px solid #FED7AA", p: 1 } }}>
      <DialogTitle sx={{ color: "#7C2D12", fontWeight: "bold" }}>Reset Password</DialogTitle>
      <DialogContent>
        <TextField fullWidth label="Registered Email" margin="dense"
          type="email" value={email}
          onChange={(e) => setEmail(e.target.value)} sx={textFieldSx} />
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} sx={{ color: "#7C2D12" }}>Cancel</Button>
        <Button variant="contained" onClick={handleSend}
          sx={{ background: "#F97316", borderRadius: "8px", "&:hover": { background: "#EA580C" } }}>
          Send Reset Link
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ForgotPasswordDialog;
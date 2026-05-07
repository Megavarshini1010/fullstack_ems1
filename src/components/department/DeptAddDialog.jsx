// ─────────────────────────────────────────────
//  components/department/DeptAddDialog.jsx
// ─────────────────────────────────────────────
import React from "react";
import {
  Dialog, DialogContent, DialogActions,
  Button, TextField, Typography,
} from "@mui/material";
import PropTypes from "prop-types";
import DialogHeader from "../shared/DialogHeader";
import {
  deptBackdropSx,
  deptDialogContentSx,
  deptDialogLabelSx,
  deptDialogActionsSx,
  deptCancelBtnSx,
  deptPrimaryBtnSx,
} from "../../styles/departmentStyles";

export default function DeptAddDialog({ open, name, saving, onChange, onSave, onClose }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{ backdrop: { sx: deptBackdropSx } }}
    >
      <DialogHeader title="Add Department" />
      <DialogContent sx={deptDialogContentSx}>
        <Typography variant="caption" sx={deptDialogLabelSx}>
          DEPARTMENT NAME
        </Typography>
        <TextField
          autoFocus
          fullWidth
          placeholder="e.g. Engineering"
          value={name}
          onChange={onChange}
          onKeyDown={(e) => e.key === "Enter" && onSave()}
        />
      </DialogContent>
      <DialogActions sx={deptDialogActionsSx}>
        <Button onClick={onClose} sx={deptCancelBtnSx}>Cancel</Button>
        <Button variant="contained" color="primary" onClick={onSave} disabled={saving} sx={deptPrimaryBtnSx}>
          {saving ? "Saving…" : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

DeptAddDialog.propTypes = {
  open:     PropTypes.bool.isRequired,
  name:     PropTypes.string.isRequired,
  saving:   PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  onSave:   PropTypes.func.isRequired,
  onClose:  PropTypes.func.isRequired,
};
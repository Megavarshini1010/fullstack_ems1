// ─────────────────────────────────────────────
//  components/department/DeptEditConfirmDialog.jsx
// ─────────────────────────────────────────────
import React from "react";
import {
  Dialog, DialogContent, DialogActions,
  Button, Typography, Box,
} from "@mui/material";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import PropTypes from "prop-types";
import DialogHeader from "../shared/DialogHeader";
import {
  deptBackdropSx,
  deptDialogContentSx,
  deptDialogActionsSx,
  deptCancelBtnSx,
  deptPrimaryBtnSx,
  deptConfirmWarningBoxSx,
  deptConfirmWarningIconSx,
  deptConfirmTitleSx,
  deptConfirmBodySx,
  deptConfirmNoEmpSx,
} from "../../styles/departmentStyles";

export default function DeptEditConfirmDialog({ open, pendingEdit, saving, onConfirm, onClose }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{ backdrop: { sx: deptBackdropSx } }}
    >
      <DialogHeader title="Confirm Update" />
      <DialogContent sx={deptDialogContentSx}>
        {pendingEdit?.count > 0 ? (
          <Box sx={deptConfirmWarningBoxSx}>
            <WarningAmberRoundedIcon sx={deptConfirmWarningIconSx} />
            <Box>
              <Typography sx={deptConfirmTitleSx}>
                This will affect {pendingEdit.count} employee{pendingEdit.count !== 1 ? "s" : ""}
              </Typography>
              <Typography sx={deptConfirmBodySx}>
                Renaming to <strong>"{pendingEdit?.name}"</strong> will automatically update department
                name for all {pendingEdit.count} employee record{pendingEdit.count !== 1 ? "s" : ""}.
              </Typography>
            </Box>
          </Box>
        ) : (
          <Typography sx={deptConfirmNoEmpSx}>
            Rename department to <strong>"{pendingEdit?.name}"</strong>? No employees are currently assigned.
          </Typography>
        )}
      </DialogContent>
      <DialogActions sx={deptDialogActionsSx}>
        <Button onClick={onClose} sx={deptCancelBtnSx}>Cancel</Button>
        <Button variant="contained" color="primary" onClick={onConfirm} disabled={saving} sx={deptPrimaryBtnSx}>
          {saving ? "Updating…" : "Yes, Update"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

DeptEditConfirmDialog.propTypes = {
  open:        PropTypes.bool.isRequired,
  pendingEdit: PropTypes.object,
  saving:      PropTypes.bool.isRequired,
  onConfirm:   PropTypes.func.isRequired,
  onClose:     PropTypes.func.isRequired,
};
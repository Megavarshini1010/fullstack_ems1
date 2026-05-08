// ─────────────────────────────────────────────
//  components/role/RoleEditConfirmDialog.jsx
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
  roleBackdropSx, roleDialogContentSx, roleDialogActionsSx,
  roleCancelBtnSx, rolePrimaryBtnSx,
  roleConfirmWarningBoxSx, roleConfirmWarningIconSx,
  roleConfirmTitleSx, roleConfirmBodySx, roleConfirmNoEmpSx,
} from "../../styles/roleStyles";

export default function RoleEditConfirmDialog({
  open, pendingEdit, saving, getDeptName, onConfirm, onClose,
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{ backdrop: { sx: roleBackdropSx } }}
    >
      <DialogHeader title="Confirm Update" />
      <DialogContent sx={roleDialogContentSx}>
        {pendingEdit?.count > 0 ? (
          <Box sx={roleConfirmWarningBoxSx}>
            <WarningAmberRoundedIcon sx={roleConfirmWarningIconSx} />
            <Box>
              <Typography sx={roleConfirmTitleSx}>
                This will affect {pendingEdit.count} employee{pendingEdit.count !== 1 ? "s" : ""}
              </Typography>
              <Typography sx={roleConfirmBodySx}>
                Renaming to <strong>"{pendingEdit?.roleName}"</strong> will automatically update
                the role for all {pendingEdit.count} employee record{pendingEdit.count !== 1 ? "s" : ""}.
              </Typography>
            </Box>
          </Box>
        ) : (
          <Typography sx={roleConfirmNoEmpSx}>
            Update role to <strong>"{pendingEdit?.roleName}"</strong>?{" "}
            {getDeptName(pendingEdit?.departmentId) && (
              <>Moving to department <strong>"{getDeptName(pendingEdit?.departmentId)}"</strong>.</>
            )}{" "}
            No employees are currently assigned.
          </Typography>
        )}
      </DialogContent>

      <DialogActions sx={roleDialogActionsSx}>
        <Button onClick={onClose} sx={roleCancelBtnSx}>Cancel</Button>
        <Button
          variant="contained" color="primary"
          onClick={onConfirm}
          disabled={saving}
          sx={rolePrimaryBtnSx}
        >
          {saving ? "Updating…" : "Yes, Update"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

RoleEditConfirmDialog.propTypes = {
  open:        PropTypes.bool.isRequired,
  pendingEdit: PropTypes.object,
  saving:      PropTypes.bool.isRequired,
  getDeptName: PropTypes.func.isRequired,
  onConfirm:   PropTypes.func.isRequired,
  onClose:     PropTypes.func.isRequired,
};
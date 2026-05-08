
import React from "react";
import { Box, Button } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { orangeTheme, ConfirmDialog, RoleTable, RoleAddDialog, RoleEditDialog, RoleEditConfirmDialog } from "../components";
import { useRoles } from "../hooks/useRoles";
import {
  rolePageWrapperSx,
  roleAddBtnRowSx,
  roleAddBtnSx,
} from "../styles/roleStyles";

export default function Roles() {
  const {
    rows, visibleRows, loading, depts,
    visibleCount, sentinelRef,
    addOpen, addRoleName, addDeptId, addSaving,
    openAddDialog, closeAddDialog, handleAdd,
    onAddRoleNameChange, setAddDeptId,
    editRow, editSaving, editConfirmOpen, pendingEdit,
    isEditChanged, getDeptName,
    openEditDialog, closeEditDialog, handleEditClick,
    handleUpdateConfirmed, onEditRoleNameChange,
    setEditConfirmOpen, setEditRow,
    delId, delLoading,
    openDeleteDialog, closeDeleteDialog, handleDelete,
  } = useRoles();

  return (
    <ThemeProvider theme={orangeTheme}>
      <Box sx={rolePageWrapperSx}>

        {/* ── Add Button ── */}
        <Box sx={roleAddBtnRowSx}>
          <Button variant="contained" onClick={openAddDialog} sx={roleAddBtnSx}>
            Add Role
          </Button>
        </Box>

        {/* ── Table ── */}
        <RoleTable
          loading={loading}
          visibleRows={visibleRows}
          rows={rows}
          visibleCount={visibleCount}
          sentinelRef={sentinelRef}
          onEdit={openEditDialog}
          onDelete={openDeleteDialog}
        />
      </Box>

      {/* ── Add Dialog ── */}
      <RoleAddDialog
        open={addOpen}
        depts={depts}
        addDeptId={addDeptId}
        addRoleName={addRoleName}
        saving={addSaving}
        onDeptChange={(e) => { setAddDeptId(e.target.value); }}
        onRoleNameChange={onAddRoleNameChange}
        onSave={handleAdd}
        onClose={closeAddDialog}
      />

      {/* ── Edit Dialog ── */}
      <RoleEditDialog
        editRow={editRow}
        depts={depts}
        saving={editSaving}
        isEditChanged={isEditChanged}
        onDeptChange={(e) => setEditRow((p) => ({ ...p, departmentId: e.target.value }))}
        onRoleNameChange={onEditRoleNameChange}
        onUpdate={handleEditClick}
        onClose={closeEditDialog}
      />

      {/* ── Edit Confirm Dialog ── */}
      <RoleEditConfirmDialog
        open={editConfirmOpen}
        pendingEdit={pendingEdit}
        saving={editSaving}
        getDeptName={getDeptName}
        onConfirm={handleUpdateConfirmed}
        onClose={() => setEditConfirmOpen(false)}
      />

      {/* ── Delete Confirm ── */}
      <ConfirmDialog
        open={!!delId}
        title="Delete Role"
        message="Are you sure you want to permanently delete this role? This action cannot be undone."
        confirmLabel="Delete"
        loading={delLoading}
        onConfirm={handleDelete}
        onCancel={closeDeleteDialog}
      />
    </ThemeProvider>
  );
}
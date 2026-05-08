// ─────────────────────────────────────────────
//  components/role/RoleTable.jsx
//  Columns: Role ID | Dept Name | Role Name | Created At | Updated At | Actions
// ─────────────────────────────────────────────
import React from "react";
import {
  Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, IconButton, Skeleton, Chip, Box, Typography, Tooltip,
} from "@mui/material";
import EditRoundedIcon   from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import WorkRoundedIcon   from "@mui/icons-material/WorkRounded";
import PropTypes from "prop-types";
import { formatDateTime, formatRoleId } from "../../utils/roleUtils";
import {
  roleTablePaperSx, roleTableContainerSx, roleTableSx,
  roleHeadCellIdSx, roleHeadCellDeptSx, roleHeadCellNameSx,
  roleHeadCellDateSx, roleHeadCellActionsSx,
  roleRowSx, roleIdChipSx, roleDeptCellSx, roleNameCellSx,
  roleDateCellSx, roleActionCellSx, roleActionBoxSx,
  roleEditBtnSx, roleDeleteBtnSx,
  roleEmptyCellSx, roleEmptyIconSx, roleEmptyTextSx,
  roleSentinelCellSx, roleSentinelBoxSx, roleBounceDotSx,
} from "../../styles/roleStyles";

export default function RoleTable({
  loading, visibleRows, rows, visibleCount, sentinelRef, onEdit, onDelete,
}) {
  return (
    <Paper elevation={0} sx={roleTablePaperSx}>
      <TableContainer sx={roleTableContainerSx}>
        <Table sx={roleTableSx}>
          <TableHead>
            <TableRow>
              <TableCell sx={roleHeadCellIdSx}>Role ID</TableCell>
              <TableCell sx={roleHeadCellDeptSx}>Department</TableCell>
              <TableCell sx={roleHeadCellNameSx}>Role Name</TableCell>
              <TableCell sx={roleHeadCellDateSx}>Created At</TableCell>
              <TableCell sx={roleHeadCellDateSx}>Updated At</TableCell>
              <TableCell sx={roleHeadCellActionsSx}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <TableRow key={i}>
                    {Array.from({ length: 6 }).map((__, j) => (
                      <TableCell key={j} sx={{ px: 2 }}>
                        <Skeleton width={j === 5 ? 60 : 100} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              : visibleRows.length > 0
                ? visibleRows.map((role, idx) => (
                    <TableRow key={role.id} sx={roleRowSx(idx)}>
                      <TableCell sx={{ px: 2, py: "10px" }}>
                        <Chip label={formatRoleId(role.id)} size="small" sx={roleIdChipSx} />
                      </TableCell>
                      <TableCell sx={roleDeptCellSx}>{role.departmentName}</TableCell>
                      <TableCell sx={roleNameCellSx}>{role.roleName}</TableCell>
                      <TableCell sx={roleDateCellSx}>{formatDateTime(role.createdAt)}</TableCell>
                      <TableCell sx={roleDateCellSx}>{formatDateTime(role.updatedAt)}</TableCell>
                      <TableCell sx={roleActionCellSx}>
                        <Box sx={roleActionBoxSx}>
                          <Tooltip title="Edit" arrow>
                            <IconButton size="small" onClick={() => onEdit(role)} sx={roleEditBtnSx}>
                              <EditRoundedIcon sx={{ fontSize: 15 }} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete" arrow>
                            <IconButton size="small" onClick={() => onDelete(role.id)} sx={roleDeleteBtnSx}>
                              <DeleteRoundedIcon sx={{ fontSize: 15 }} />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                : (
                  <TableRow>
                    <TableCell colSpan={6} sx={roleEmptyCellSx}>
                      <WorkRoundedIcon sx={roleEmptyIconSx} />
                      <Typography variant="body2" sx={roleEmptyTextSx}>
                        No roles found.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )
            }

            {!loading && visibleCount < rows.length && (
              <TableRow ref={sentinelRef}>
                <TableCell colSpan={6} sx={roleSentinelCellSx}>
                  <Box sx={roleSentinelBoxSx}>
                    {[0, 1, 2].map((i) => (
                      <Box key={i} sx={roleBounceDotSx(i)} />
                    ))}
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}

RoleTable.propTypes = {
  loading:      PropTypes.bool.isRequired,
  visibleRows:  PropTypes.array.isRequired,
  rows:         PropTypes.array.isRequired,
  visibleCount: PropTypes.number.isRequired,
  sentinelRef:  PropTypes.object.isRequired,
  onEdit:       PropTypes.func.isRequired,
  onDelete:     PropTypes.func.isRequired,
};
// ─────────────────────────────────────────────
//  hooks/useAddEmployee.js
//  Form state + submit for Add / Edit employee
//  Matches EmployeeRequest: all new personal fields + existing fields
// ─────────────────────────────────────────────
import { useState, useEffect } from "react";
import { createEmployee, updateEmployee } from "../service/employeeService";
import { getDepartments } from "../service/departmentService";
import { getRoles }       from "../service/roleService";
import { showToast }      from "../utils/toastUtils";
import { validateEmployeeForm } from "../utils/employeeUtils";

const EMPTY_FORM = {
  // ── Personal fields (new) ──
  firstName:       "",
  lastName:        "",
  employeeName:    "",   // auto-combined or manual full name
  phoneNumber:     "",
  dateOfBirth:     "",
  gender:          "",
  employeeAddress: "",
  pincode:         "",
  joiningDate:     "",
  // ── Existing fields ────────
  salary:          "",
  departmentId:    "",
  roleIds:         [],   // List<String> — backend expects array
};

export const useAddEmployee = ({ editData, onClose }) => {
  const isEdit = Boolean(editData);

  const [form,          setForm]          = useState(EMPTY_FORM);
  const [departments,   setDepartments]   = useState([]);
  const [roles,         setRoles]         = useState([]);
  const [filteredRoles, setFilteredRoles] = useState([]);
  const [loading,       setLoading]       = useState(false);
  const [ddLoading,     setDdLoading]     = useState(true);

  // ── Load dropdowns ──────────────────────────────────────────────────────────
  useEffect(() => {
    Promise.all([getDepartments(), getRoles()])
      .then(([depts, roleList]) => {
        setDepartments(depts);
        setRoles(roleList);
      })
      .catch(() => showToast("error", "Failed to load departments / roles"))
      .finally(() => setDdLoading(false));
  }, []);

  // ── Populate form on edit ───────────────────────────────────────────────────
  useEffect(() => {
    if (editData) {
      setForm({
        firstName:       editData.firstName       || "",
        lastName:        editData.lastName        || "",
        employeeName:    editData.employeeName    || "",
        phoneNumber:     editData.phoneNumber     || "",
        dateOfBirth:     editData.dateOfBirth     || "",
        gender:          editData.gender          || "",
        employeeAddress: editData.employeeAddress || "",
        pincode:         editData.pincode         || "",
        joiningDate:     editData.joiningDate     || "",
        salary:          String(editData.salary   || ""),
        departmentId:    editData.departmentId    || "",
        roleIds:         editData.roleIds         || [],
      });
      if (editData.departmentId) {
        setFilteredRoles(roles.filter(
          (r) => String(r.departmentId) === String(editData.departmentId)
        ));
      }
    } else {
      setForm(EMPTY_FORM);
      setFilteredRoles([]);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editData]);

  // ── Helpers ─────────────────────────────────────────────────────────────────
  const setField = (key) => (e) =>
    setForm((p) => ({ ...p, [key]: e.target?.value ?? e }));

  const handleDeptChange = (deptId) => {
    setForm((p) => ({ ...p, departmentId: deptId, roleIds: [] }));
    setFilteredRoles(roles.filter((r) => String(r.departmentId) === String(deptId)));
  };

  const handleRoleToggle = (roleId) => {
    setForm((p) => {
      const exists = p.roleIds.includes(roleId);
      return {
        ...p,
        roleIds: exists ? p.roleIds.filter((id) => id !== roleId) : [...p.roleIds, roleId],
      };
    });
  };

  // ── Auto-combine first + last into employeeName ───────────────────────────
  const handleFirstNameChange = (e) => {
    const v = e.target.value;
    setForm((p) => ({
      ...p,
      firstName: v,
      employeeName: `${v} ${p.lastName}`.trim(),
    }));
  };

  const handleLastNameChange = (e) => {
    const v = e.target.value;
    setForm((p) => ({
      ...p,
      lastName: v,
      employeeName: `${p.firstName} ${v}`.trim(),
    }));
  };

  // ── Submit ───────────────────────────────────────────────────────────────────
  const handleSave = async () => {
    const err = validateEmployeeForm(form, isEdit);
    if (err) { showToast("error", err); return; }

    const payload = {
      firstName:       form.firstName.trim(),
      lastName:        form.lastName.trim(),
      employeeName:    form.employeeName.trim(),
      phoneNumber:     form.phoneNumber.trim(),
      dateOfBirth:     form.dateOfBirth,
      gender:          form.gender,
      employeeAddress: form.employeeAddress.trim(),
      pincode:         form.pincode.trim(),
      joiningDate:     form.joiningDate,
      salary:          Number(form.salary),
      departmentId:    form.departmentId,
      roleIds:         form.roleIds,
    };

    try {
      setLoading(true);
      if (isEdit) {
        await updateEmployee(editData.id, payload);
        showToast("success", "Employee updated successfully");
      } else {
        await createEmployee(payload);
        showToast("success", "Employee added successfully");
      }
      onClose(true);
    } catch (e) {
      showToast("error",
        e?.response?.data?.message || e?.message ||
        (isEdit ? "Update failed" : "Failed to add employee")
      );
    } finally {
      setLoading(false);
    }
  };

  return {
    form, isEdit, loading, ddLoading,
    departments, roles, filteredRoles,
    setField,
    handleFirstNameChange,
    handleLastNameChange,
    handleDeptChange,
    handleRoleToggle,
    handleSave,
  };
};
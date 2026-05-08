import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import uiReducer from "./uiSlice";
import departmentReducer from "./departmentSlice";
import roleReducer from  "./roleSlice";
import employeeReducer    from "./employeeSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    ui:uiReducer,
     departments: departmentReducer,
     roles: roleReducer,
     employees:employeeReducer,
  },
});

export default store;
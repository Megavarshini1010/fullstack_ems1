import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import uiReducer from "./uiSlice";
import departmentReducer from "./departmentSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    ui:uiReducer,
     departments: departmentReducer,
  },
});

export default store;
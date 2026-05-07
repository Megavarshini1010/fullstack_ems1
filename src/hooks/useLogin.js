// hooks/useLogin.js
import { useState, useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser, selectAuthLoading, selectAuthError, clearError } from "../store/authSlice";
import { validateLoginForm } from "../utils/authValidation"; // ✅ from utils

const INITIAL_FORM = { username: "", password: "" };

export const useLogin = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const loading   = useSelector(selectAuthLoading);
  const authError = useSelector(selectAuthError);

  const [form, setForm]                = useState(INITIAL_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [openForgot, setOpenForgot]    = useState(false);

  useEffect(() => {
    if (authError) {
      toast.error(authError);
      dispatch(clearError());
    }
  }, [authError, dispatch]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

    
      const { isValid, error } = validateLoginForm(form);
      if (!isValid) {
        toast.error(error);
        return;
      }

      const trimmed = {
        username: form.username.trim(),
        password: form.password.trim(),
      };
//await removed in this line because unwabted
      const result = await  dispatch(loginUser(trimmed));
      if (loginUser.fulfilled.match(result)) {
        toast.success("Login successful");
        navigate("/dashboard", { replace: true });
      }
    },
    [form, dispatch, navigate]
  );

  const togglePassword = useCallback(
    () => setShowPassword((prev) => !prev),
    []
  );

  return {
    form, loading, showPassword, openForgot,
    handleChange, handleSubmit, togglePassword, setOpenForgot,
  };
};
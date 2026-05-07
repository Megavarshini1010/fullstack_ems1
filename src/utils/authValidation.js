// utils/authValidation.js

/**
 * Validates login form fields.
 * @param {{ username: string, password: string }} form
 * @returns {{ isValid: boolean, error: string | null }}
 */
export const validateLoginForm = ({ username, password }) => {
  if (!username.trim() || !password.trim()) {
    return { isValid: false, error: "Please fill all fields" };
  }

  if (username.trim().length < 3) {
    return { isValid: false, error: "Username must be at least 3 characters" };
  }

  if (password.trim().length < 6) {
    return { isValid: false, error: "Password must be at least 6 characters" };
  }

  return { isValid: true, error: null };
};

/**
 * Validates forgot password email field.
 * @param {string} email
 * @returns {{ isValid: boolean, error: string | null }}
 */
export const validateForgotPasswordForm = (email) => {
  if (!email.trim()) {
    return { isValid: false, error: "Please enter your email" };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return { isValid: false, error: "Please enter a valid email" };
  }

  return { isValid: true, error: null };
};
// pages/Login.jsx
import { Box, Typography, TextField, Button,
  Checkbox, FormControlLabel, IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import AuthLayout from "../layouts/auth/AuthLayout";
import ForgotPasswordDialog from "../components/ForgetPasswordDialog";
import SocialButton from "../components/SocialButton";                
import { useLogin } from "../hooks/useLogin";
import {
  slideInUp, cardSx, textFieldSx, loginButtonSx,
  formWrapperSx, rememberRowSx, checkboxSx, forgotTextSx,
  dividerRowSx, dividerLineSx, socialRowSx,
  signUpTextSx, signUpLinkSx, headerBoxSx,
} from "../styles/authStyles";
import {GoogleIcon,GitHubIcon} from "../components/AuthIcon"
    
const Login = () => {
  const {
    form, loading, showPassword, openForgot,
    handleChange, handleSubmit, togglePassword, setOpenForgot,
  } = useLogin();

  return (
    <AuthLayout>
      <Box sx={{ ...cardSx, animation: `${slideInUp} 0.6s ease-out` }}>

        <Box sx={headerBoxSx}>
          <Typography variant="h5" fontWeight="800" sx={{ color: "#7C2D12" }}>
            Welcome Back
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Sign in to your admin account
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit} sx={formWrapperSx}>

          <TextField fullWidth label="Username" name="username"
            value={form.username} onChange={handleChange}
            autoComplete="username" sx={textFieldSx} />

          <TextField fullWidth label="Password" name="password"
            type={showPassword ? "text" : "password"}
            value={form.password} onChange={handleChange}
            autoComplete="current-password" sx={textFieldSx}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={togglePassword} edge="end" sx={{ color: "#F97316" }}>
                      {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          <Box sx={rememberRowSx}>
            <FormControlLabel sx={{ m: 0 }}
              control={<Checkbox size="small" sx={checkboxSx} />}
              label={<Typography variant="body2" color="text.secondary" fontSize="12px">Remember me</Typography>}
            />
            <Typography variant="body2" onClick={() => setOpenForgot(true)} sx={forgotTextSx}>
              Forgot password?
            </Typography>
          </Box>

          <Button type="submit" disabled={loading} sx={loginButtonSx}>
            {loading ? "Logging in..." : "LOGIN"}
          </Button>

          <Box sx={dividerRowSx}>
            <Box sx={dividerLineSx} />
            <Typography variant="body2" sx={{ color: "#9CA3AF", fontSize: "11px" }}>
              OR continue with
            </Typography>
            <Box sx={dividerLineSx} />
          </Box>

          <Box sx={socialRowSx}>
            <SocialButton icon={<GoogleIcon />} label="Google"
              hoverStyles={{ borderColor: "#4285F4", color: "#4285F4", background: "#f0f4ff" }} />
            <SocialButton icon={<GitHubIcon />} label="GitHub"
              hoverStyles={{ borderColor: "#333", color: "#312a23", background: "#f6f8fa" }} />
          </Box>

          <Typography variant="body2" color="text.secondary" sx={signUpTextSx}>
            Don't have an account?{" "}
            <Box component="span" sx={signUpLinkSx}>Sign up</Box>
          </Typography>

        </Box>
      </Box>

      <ForgotPasswordDialog open={openForgot} onClose={() => setOpenForgot(false)} />
    </AuthLayout>
  );
};

export default Login;
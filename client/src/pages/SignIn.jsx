import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Alert, Box, Button, Container, IconButton, InputAdornment, Link as MuiLink, Paper, Stack, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const SignIn = () => {
  const navigate = useNavigate();
  const { signin, loading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (event) => setFormData({ ...formData, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    if (!formData.email || !formData.password) return setError("Please enter email and password");
    try {
      await signin(formData);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Sign in failed");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper elevation={2} sx={{ p: { xs: 3, sm: 4 } }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h4" fontWeight={700}>Welcome back</Typography>
            <Typography color="text.secondary">Sign in to manage your leads.</Typography>
          </Box>
          {error && <Alert severity="error">{error}</Alert>}
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} fullWidth required />
              <TextField label="Password" name="password" type={showPassword ? "text" : "password"} value={formData.password} onChange={handleChange} fullWidth required InputProps={{ endAdornment: <InputAdornment position="end"><IconButton onClick={() => setShowPassword((value) => !value)} edge="end">{showPassword ? <VisibilityOff /> : <Visibility />}</IconButton></InputAdornment> }} />
              <Button type="submit" variant="contained" size="large" disabled={loading}>{loading ? "Signing in..." : "Sign In"}</Button>
            </Stack>
          </Box>
          <Typography textAlign="center">New here? <MuiLink component={Link} to="/signup">Create an account</MuiLink></Typography>
        </Stack>
      </Paper>
    </Container>
  );
};

export default SignIn;

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Alert, Box, Button, Container, IconButton, InputAdornment, Link as MuiLink, Paper, Stack, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const SignUp = () => {
  const navigate = useNavigate();
  const { signup, loading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  const handleChange = (event) => setFormData({ ...formData, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    if (!formData.name || !formData.email || !formData.password) return setError("Please fill all fields");
    if (formData.password.length < 6) return setError("Password must be at least 6 characters");
    try {
      await signup(formData);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Sign up failed");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper elevation={2} sx={{ p: { xs: 3, sm: 4 } }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h4" fontWeight={700}>Create account</Typography>
            <Typography color="text.secondary">Start tracking your leads today.</Typography>
          </Box>
          {error && <Alert severity="error">{error}</Alert>}
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField label="Full Name" name="name" value={formData.name} onChange={handleChange} fullWidth required />
              <TextField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} fullWidth required />
              <TextField label="Password" name="password" type={showPassword ? "text" : "password"} value={formData.password} onChange={handleChange} fullWidth required InputProps={{ endAdornment: <InputAdornment position="end"><IconButton onClick={() => setShowPassword((value) => !value)} edge="end">{showPassword ? <VisibilityOff /> : <Visibility />}</IconButton></InputAdornment> }} />
              <Button type="submit" variant="contained" size="large" disabled={loading}>{loading ? "Creating account..." : "Sign Up"}</Button>
            </Stack>
          </Box>
          <Typography textAlign="center">Already have an account? <MuiLink component={Link} to="/signin">Sign in</MuiLink></Typography>
        </Stack>
      </Paper>
    </Container>
  );
};

export default SignUp;

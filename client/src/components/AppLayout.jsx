import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import BusinessIcon from "@mui/icons-material/Business";
import LogoutIcon from "@mui/icons-material/Logout";
import PeopleIcon from "@mui/icons-material/People";
import SpaceDashboardIcon from "@mui/icons-material/SpaceDashboard";
import { Box, Button, Stack, Typography } from "@mui/material";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const menuItems = [
  { label: "Dashboard", path: "/dashboard", icon: <SpaceDashboardIcon fontSize="small" /> },
  { label: "Leads", path: "/leads", icon: <PeopleIcon fontSize="small" /> },
  { label: "Companies", path: "/companies", icon: <BusinessIcon fontSize="small" /> },
  { label: "Tasks", path: "/tasks", icon: <AssignmentTurnedInIcon fontSize="small" /> }
];

const AppLayout = ({ children }) => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#eef2f8" }}>
      <Box sx={{ position: "fixed", left: 0, top: 0, bottom: 0, width: { xs: 76, md: 250 }, bgcolor: "#0f172a", color: "white", px: { xs: 1, md: 2.5 }, py: 4, zIndex: 20 }}>
        <Typography variant="h5" fontWeight={800} sx={{ mb: 5, display: { xs: "none", md: "block" } }}>Mini CRM</Typography>
        <Typography variant="h6" fontWeight={800} textAlign="center" sx={{ mb: 5, display: { xs: "block", md: "none" } }}>CRM</Typography>
        <Stack spacing={1.5}>
          {menuItems.map((item) => (
            <Box key={item.path} component={NavLink} to={item.path} sx={{ display: "flex", alignItems: "center", justifyContent: { xs: "center", md: "flex-start" }, gap: 1.4, color: "#dbeafe", px: 1.5, py: 1.2, borderRadius: 1.5, fontWeight: 700, "&.active": { bgcolor: "rgba(37, 99, 235, 0.25)", color: "#ffffff" }, "&:hover": { bgcolor: "rgba(255, 255, 255, 0.08)" } }}>
              {item.icon}
              <Box component="span" sx={{ display: { xs: "none", md: "inline" } }}>{item.label}</Box>
            </Box>
          ))}
        </Stack>
      </Box>

      <Box sx={{ position: "fixed", top: 0, left: { xs: 76, md: 250 }, right: 0, height: 64, bgcolor: "#2451d6", color: "white", display: "flex", alignItems: "center", justifyContent: "space-between", px: { xs: 2, md: 3 }, boxShadow: "0 2px 8px rgba(15, 23, 42, 0.18)", zIndex: 10 }}>
        <Typography fontWeight={800}>Mini CRM</Typography>
        <Stack direction="row" spacing={1.2} alignItems="center">
          <Typography fontWeight={700} sx={{ display: { xs: "none", sm: "block" } }}>{user?.name || "Admin"}</Typography>
          <Typography sx={{ display: { xs: "none", sm: "block" } }}>|</Typography>
          <Button color="inherit" startIcon={<LogoutIcon />} onClick={handleLogout} sx={{ fontWeight: 700 }}>Logout</Button>
        </Stack>
      </Box>

      <Box component="main" sx={{ ml: { xs: "76px", md: "250px" }, pt: "64px", minHeight: "100vh" }}>
        <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>{children}</Box>
      </Box>
    </Box>
  );
};

export default AppLayout;

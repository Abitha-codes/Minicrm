import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import BusinessIcon from "@mui/icons-material/Business";
import GroupsIcon from "@mui/icons-material/Groups";
import TaskIcon from "@mui/icons-material/Task";
import { Alert, Box, Grid, Paper, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import AppLayout from "../components/AppLayout.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import api from "../services/api.js";

const statStyles = [
  { color: "#2563eb", bg: "#dbeafe", icon: <GroupsIcon /> },
  { color: "#16a34a", bg: "#dcfce7", icon: <BusinessIcon /> },
  { color: "#f59e0b", bg: "#fef3c7", icon: <TaskIcon /> },
  { color: "#7c3aed", bg: "#ede9fe", icon: <AssignmentTurnedInIcon /> },
];

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalLeads: 0,
    totalCompanies: 0,
    tasksDueToday: 0,
    completedTasks: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [leadRes, companyRes, taskRes] = await Promise.all([
        api.get("/leads", { params: { page: 1, limit: 1 } }),
        api.get("/companies"),
        api.get("/tasks"),
      ]);

      const tasks = taskRes.data;

      const today = new Date().toISOString().split("T")[0];

      const dueToday = tasks.filter(
        (task) =>
          task.dueDate &&
          task.dueDate.substring(0, 10) === today &&
          task.status === "Pending"
      ).length;

      const completed = tasks.filter(
        (task) => task.status === "Completed"
      ).length;

      setStats({
        totalLeads: leadRes.data.total || 0,
        totalCompanies: companyRes.data.length || 0,
        tasksDueToday: dueToday,
        completedTasks: completed,
      });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    {
      label: "Total Leads",
      value: stats.totalLeads,
    },
    {
      label: "Total Companies",
      value: stats.totalCompanies,
    },
    {
      label: "Tasks Due Today",
      value: stats.tasksDueToday,
    },
    {
      label: "Completed Tasks",
      value: stats.completedTasks,
    },
  ];

  return (
    <AppLayout>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" fontWeight={800}>
            Dashboard
          </Typography>

          <Typography color="text.secondary">
            A quick overview of your CRM activity.
          </Typography>
        </Box>

        {error && <Alert severity="error">{error}</Alert>}

        {loading ? (
          <LoadingSpinner />
        ) : (
          <Grid container spacing={3} sx={{ maxWidth: 760 }}>
            {cards.map((card, index) => {
              const style = statStyles[index];

              return (
                <Grid item xs={12} sm={6} key={card.label}>
                  <Paper
                    elevation={3}
                    sx={{
                      minHeight: 170,
                      p: 3,
                      borderRadius: 2,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      border: "1px solid #e2e8f0",
                      boxShadow: "0 12px 28px rgba(15,23,42,0.10)",
                    }}
                  >
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography variant="h6" fontWeight={800}>
                        {card.label}
                      </Typography>

                      <Box
                        sx={{
                          width: 46,
                          height: 46,
                          borderRadius: 2,
                          display: "grid",
                          placeItems: "center",
                          color: style.color,
                          bgcolor: style.bg,
                        }}
                      >
                        {style.icon}
                      </Box>
                    </Stack>

                    <Typography
                      variant="h3"
                      fontWeight={800}
                      sx={{ color: style.color }}
                    >
                      {card.value}
                    </Typography>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Stack>
    </AppLayout>
  );
};

export default Dashboard;
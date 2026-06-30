import { useState } from "react";
import {Button,Container,MenuItem,Paper,Stack,Table,TableBody,TableCell,TableContainer,TableHead,TableRow,TextField,Typography,} from "@mui/material";
import AppLayout from "../components/AppLayout";
import { useEffect } from "react";
import api from "../services/api.js";

const Tasks = () => {
  const [title, setTitle] = useState("");
  const [lead, setLead] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [tasks, setTasks] = useState([]);
  const fetchTasks = async () => {
  try {
    const { data } = await api.get("/tasks");
    setTasks(data);
  } catch (err) {
    console.log(err);
  }
};
  useEffect(() => {
    fetchTasks();
  }, []);
  const addTask = async () => {
  if (!title || !lead || !dueDate) {
    alert("Please fill all fields");
    return;
  }

  try {
    await api.post("/tasks", {
      title,
      lead,
      dueDate,
    });

    setTitle("");
    setLead("");
    setDueDate("");

    fetchTasks();
  } catch (err) {
    alert("Unable to add task");
  }
};
  const markDone = async (id) => {
  try {
    await api.put("/tasks/" + id, {
      status: "Completed",
    });

    fetchTasks();
  } catch (err) {
    alert("Unable to update task");
  }
};
  const deleteTask = async (id) => {
  try {
    await api.delete("/tasks/" + id);

    fetchTasks();
  } catch (err) {
    alert("Unable to delete task");
  }
};
  return (
    <AppLayout>
      <Container maxWidth="xl">
        <Stack spacing={3}>
          <Typography variant="h4" fontWeight={800}>
            Tasks
          </Typography>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}>
            <TextField
              label="Task Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              sx={{ width: 230, bgcolor: "white" }}/>
            <TextField
              select
              label="Lead"
              value={lead}
              onChange={(e) => setLead(e.target.value)}
              sx={{ width: 180, bgcolor: "white" }}>
              <MenuItem value="Sample Lead">Sample Lead</MenuItem>
              <MenuItem value="John">John</MenuItem>
              <MenuItem value="David">David</MenuItem>
            </TextField>
            <TextField
              type="date"
              label="Due Date"
              InputLabelProps={{ shrink: true }}
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              sx={{ width: 180, bgcolor: "white" }}/>
            <Button variant="contained" onClick={addTask}>Add Task</Button>
          </Stack>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><b>Title</b></TableCell>
                  <TableCell><b>Lead</b></TableCell>
                  <TableCell><b>Due Date</b></TableCell>
                  <TableCell><b>Status</b></TableCell>
                  <TableCell><b>Actions</b></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tasks.map((task) => (
                  <TableRow key={task._id}>
                    <TableCell>{task.title}</TableCell>
                    <TableCell>{task.lead}</TableCell>
                    <TableCell>{task.dueDate}</TableCell>
                    <TableCell>{task.status}</TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <Button variant="contained" color="success" size="small" disabled={task.status === "Completed"} onClick={() => markDone(task._id)}>Done</Button>
                        <Button variant="contained" color="error" size="small" onClick={() => deleteTask(task._id)}>Delete</Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
                {tasks.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} align="center">
                      No Tasks Available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Stack>
      </Container>
    </AppLayout>
  );
};
export default Tasks;
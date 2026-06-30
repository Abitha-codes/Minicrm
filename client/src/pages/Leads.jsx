import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { Alert, Box, Button, Chip, Container, IconButton, MenuItem, Pagination, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Tooltip, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import AppLayout from "../components/AppLayout.jsx";
import LeadForm from "../components/LeadForm.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import api from "../services/api.js";

const statusColors = { New: "primary", Contacted: "info", Qualified: "success", Lost: "error" };

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [openForm, setOpenForm] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);

  const fetchLeads = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/leads", { params: { search, status, page, limit: 5 } });
      setLeads(data.leads);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to fetch leads");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLeads(); }, [page, status]);

  const handleSearch = (event) => {
    event.preventDefault();
    setPage(1);
    fetchLeads();
  };

  const handleSubmitLead = async (formData) => {
    setMessage("");
    setError("");
    try {
      if (selectedLead) {
        await api.put('/leads/' + selectedLead._id, formData);
        setMessage("Lead updated successfully");
      } else {
        await api.post("/leads", formData);
        setMessage("Lead added successfully");
      }
      setOpenForm(false);
      setSelectedLead(null);
      fetchLeads();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save lead");
    }
  };

  const handleDelete = async (leadId) => {
    if (!window.confirm("Delete this lead?")) return;
    setMessage("");
    setError("");
    try {
      await api.delete('/leads/' + leadId);
      setMessage("Lead deleted successfully");
      fetchLeads();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete lead");
    }
  };

  return (
    <AppLayout>
      <Container maxWidth="xl" disableGutters>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h4" fontWeight={800}>Leads</Typography>
            <Typography color="text.secondary">Track people and companies interested in your product.</Typography>
          </Box>
          {message && <Alert severity="success">{message}</Alert>}
          {error && <Alert severity="error">{error}</Alert>}
          <Box component="form" onSubmit={handleSearch}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={0}>
              <TextField label="Search" value={search} onChange={(event) => setSearch(event.target.value)} sx={{ width: { xs: "100%", md: 230 }, bgcolor: "white" }} />
              <TextField select label="Status" value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} sx={{ width: { xs: "100%", md: 160 }, bgcolor: "white" }}>
                <MenuItem value="">All</MenuItem>
                {["New", "Contacted", "Qualified", "Lost"].map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
              </TextField>
              <Button type="submit" variant="outlined" sx={{ borderRadius: 1, px: 3 }}>Search</Button>
              <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setSelectedLead(null); setOpenForm(true); }} sx={{ borderRadius: 1, ml: { md: 1 }, mt: { xs: 1, md: 0 } }}>Add Lead</Button>
            </Stack>
          </Box>
          <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: "0 6px 18px rgba(15, 23, 42, 0.10)" }}>
            {loading ? <LoadingSpinner /> : (
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 800 }}>Name</TableCell><TableCell sx={{ fontWeight: 800 }}>Email</TableCell><TableCell sx={{ fontWeight: 800 }}>Status</TableCell><TableCell sx={{ fontWeight: 800 }}>Assigned To</TableCell><TableCell sx={{ fontWeight: 800 }} align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {leads.map((lead) => (
                    <TableRow key={lead._id}>
                      <TableCell>{lead.name}</TableCell><TableCell>{lead.email}</TableCell><TableCell><Chip label={lead.status} color={statusColors[lead.status]} size="small" /></TableCell><TableCell>{lead.company || "-"}</TableCell>
                      <TableCell align="right"><Tooltip title="Edit"><IconButton color="primary" onClick={() => { setSelectedLead(lead); setOpenForm(true); }}><EditIcon /></IconButton></Tooltip><Tooltip title="Delete"><IconButton color="error" onClick={() => handleDelete(lead._id)}><DeleteIcon /></IconButton></Tooltip></TableCell>
                    </TableRow>
                  ))}
                  {leads.length === 0 && <TableRow><TableCell colSpan={5} align="center">No leads found</TableCell></TableRow>}
                </TableBody>
              </Table>
            )}
          </TableContainer>
          <Box sx={{ display: "flex", justifyContent: "flex-start" }}><Pagination count={totalPages} page={page} color="primary" onChange={(event, value) => setPage(value)} /></Box>
        </Stack>
      </Container>
      <LeadForm open={openForm} onClose={() => setOpenForm(false)} onSubmit={handleSubmitLead} selectedLead={selectedLead} />
    </AppLayout>
  );
};

export default Leads;

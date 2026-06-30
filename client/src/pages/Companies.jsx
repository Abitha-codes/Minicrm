import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import AppLayout from "../components/AppLayout.jsx";
import CompanyForm from "../components/CompanyForm.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import api from "../services/api.js";

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [openForm, setOpenForm] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);

  const fetchCompanies = async () => {
    setLoading(true);

    try {
      const { data } = await api.get("/companies");
      setCompanies(data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load companies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleSubmitCompany = async (formData) => {
    try {
      if (selectedCompany) {
        await api.put("/companies/" + selectedCompany._id, formData);
        setMessage("Company updated successfully");
      } else {
        await api.post("/companies", formData);
        setMessage("Company added successfully");
      }

      setOpenForm(false);
      setSelectedCompany(null);

      fetchCompanies();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save company");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this company?")) return;

    try {
      await api.delete("/companies/" + id);

      setMessage("Company deleted successfully");

      fetchCompanies();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete company");
    }
  };

  return (
    <AppLayout>
      <Container maxWidth="xl" disableGutters>
        <Stack spacing={3}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="h4" fontWeight={800}>
              Companies
            </Typography>

            <Button
              variant="contained"
              onClick={() => {
                setSelectedCompany(null);
                setOpenForm(true);
              }}
            >
              + Add Company
            </Button>
          </Box>

          {message && <Alert severity="success">{message}</Alert>}
          {error && <Alert severity="error">{error}</Alert>}

          <TableContainer component={Paper}>
            {loading ? (
              <LoadingSpinner />
            ) : (
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <b>Name</b>
                    </TableCell>

                    <TableCell>
                      <b>Industry</b>
                    </TableCell>

                    <TableCell>
                      <b>Location</b>
                    </TableCell>

                    <TableCell>
                      <b>Phone</b>
                    </TableCell>

                    <TableCell>
                      <b>Website</b>
                    </TableCell>

                    <TableCell align="right">
                      <b>Actions</b>
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {companies.map((company) => (
                    <TableRow key={company._id}>
                      <TableCell>{company.name}</TableCell>

                      <TableCell>{company.industry}</TableCell>

                      <TableCell>{company.location}</TableCell>

                      <TableCell>{company.phone}</TableCell>

                      <TableCell>{company.website}</TableCell>

                      <TableCell align="right">
                        <Tooltip title="Edit">
                          <IconButton
                            color="primary"
                            onClick={() => {
                              setSelectedCompany(company);
                              setOpenForm(true);
                            }}
                          >
                            <EditIcon />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete">
                          <IconButton
                            color="error"
                            onClick={() => handleDelete(company._id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}

                  {companies.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} align="center">
                        No Companies Found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            )}
          </TableContainer>

          <CompanyForm
            open={openForm}
            onClose={() => {
              setOpenForm(false);
              setSelectedCompany(null);
            }}
            onSubmit={handleSubmitCompany}
            selectedCompany={selectedCompany}
          />
        </Stack>
      </Container>
    </AppLayout>
  );
};

export default Companies;
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Stack, TextField } from "@mui/material";
import { useEffect, useState } from "react";

const emptyForm = { name: "", email: "", phone: "", company: "", status: "New", notes: "" };

const LeadForm = ({ open, onClose, onSubmit, selectedLead }) => {
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    setFormData(selectedLead ? {
      name: selectedLead.name || "",
      email: selectedLead.email || "",
      phone: selectedLead.phone || "",
      company: selectedLead.company || "",
      status: selectedLead.status || "New",
      notes: selectedLead.notes || ""
    } : emptyForm);
  }, [selectedLead, open]);

  const handleChange = (event) => setFormData({ ...formData, [event.target.name]: event.target.value });
  const handleSubmit = (event) => { event.preventDefault(); onSubmit(formData); };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{selectedLead ? "Edit Lead" : "Add Lead"}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField label="Name" name="name" value={formData.name} onChange={handleChange} required fullWidth />
            <TextField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required fullWidth />
            <TextField label="Phone" name="phone" value={formData.phone} onChange={handleChange} required fullWidth />
            <TextField label="Company" name="company" value={formData.company} onChange={handleChange} fullWidth />
            <TextField select label="Status" name="status" value={formData.status} onChange={handleChange} fullWidth>
              {["New", "Contacted", "Qualified", "Lost"].map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
            </TextField>
            <TextField label="Notes" name="notes" value={formData.notes} onChange={handleChange} fullWidth multiline rows={3} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">{selectedLead ? "Update" : "Save"}</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default LeadForm;

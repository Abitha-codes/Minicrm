import { Button, Container, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const NotFound = () => (
  <Container maxWidth="sm" sx={{ py: 8 }}>
    <Stack spacing={2} alignItems="center" textAlign="center">
      <Typography variant="h3" fontWeight={700}>404</Typography>
      <Typography color="text.secondary">This page does not exist.</Typography>
      <Button component={Link} to="/dashboard" variant="contained">Go to Dashboard</Button>
    </Stack>
  </Container>
);

export default NotFound;

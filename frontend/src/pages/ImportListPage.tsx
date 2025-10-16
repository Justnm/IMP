import { useState } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useGetImportsQuery } from '../services/imports';

const STATUSES = [
  'prospect',
  'devis',
  'achat_confirme',
  'booking_transport',
  'documents_douane',
  'expedition',
  'arrivee_port',
  'dedouanement',
  'livraison_client',
  'facturation',
  'paiement',
  'cloture',
];

export function ImportListPage(): JSX.Element {
  const [status, setStatus] = useState<string>('');
  const { data, isLoading } = useGetImportsQuery({ 'filter.status': status || undefined });

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Imports
      </Typography>
      <Box display="flex" gap={2} mb={2}>
        <TextField
          select
          label="Statut"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          sx={{ minWidth: 220 }}
        >
          <MenuItem value="">Tous</MenuItem>
          {STATUSES.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
        <Button component={Link} to="/imports/new" variant="contained" color="primary">
          Nouveau dossier
        </Button>
      </Box>
      <Paper>
        {isLoading ? (
          <Box p={4} display="flex" justifyContent="center">
            <CircularProgress />
          </Box>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Client</TableCell>
                <TableCell>Statut</TableCell>
                <TableCell>Incoterm</TableCell>
                <TableCell align="right">Montant estimé</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data?.data.map((imp) => (
                <TableRow key={imp.id} hover>
                  <TableCell>
                    <Button component={Link} to={`/imports/${imp.id}`} variant="text">
                      {imp.id}
                    </Button>
                  </TableCell>
                  <TableCell>{imp.customer_name ?? 'N/A'}</TableCell>
                  <TableCell>{imp.status}</TableCell>
                  <TableCell>{imp.incoterm}</TableCell>
                  <TableCell align="right">{imp.montant_estime ?? '—'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>
    </Box>
  );
}

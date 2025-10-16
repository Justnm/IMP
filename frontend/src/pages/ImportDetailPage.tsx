import { useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  MenuItem,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import { useParams } from 'react-router-dom';
import { useTransitionImportMutation, useGetImportQuery } from '../services/imports';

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

export function ImportDetailPage(): JSX.Element {
  const { id } = useParams();
  const [tab, setTab] = useState('info');
  const [status, setStatus] = useState('');
  const [note, setNote] = useState('');
  const [transition, result] = useTransitionImportMutation();
  const { data } = useGetImportQuery(id ?? '', {
    skip: !id,
  });

  const timeline = useMemo(() => data?.timeline ?? [], [data]);

  const onSubmit = async () => {
    if (!id) return;
    await transition({ id, payload: { next_status: status, note } });
    setNote('');
  };

  return (
    <Box p={4}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4">Dossier #{id}</Typography>
      </Stack>
      <Tabs value={tab} onChange={(_, value) => setTab(value)} sx={{ mb: 3 }}>
        <Tab label="Informations" value="info" />
        <Tab label="Workflow" value="workflow" />
        <Tab label="Timeline" value="timeline" />
      </Tabs>

      {tab === 'info' && (
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle1">Client</Typography>
                <Typography>{data?.data.customer_name ?? 'N/A'}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle1">Statut actuel</Typography>
                <Typography>{data?.data.status}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {tab === 'workflow' && (
        <Card>
          <CardContent>
            <Stack spacing={2}>
              <Typography variant="h6">Transition de statut</Typography>
              {result.isError && <Alert severity="error">La transition a échoué</Alert>}
              {result.isSuccess && <Alert severity="success">Statut mis à jour</Alert>}
              <TextField
                select
                label="Nouveau statut"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              >
                {STATUSES.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                label="Note"
                multiline
                minRows={3}
                value={note}
                onChange={(event) => setNote(event.target.value)}
              />
              <Button
                onClick={onSubmit}
                variant="contained"
                disabled={!status || !note || result.isLoading}
              >
                Transitionner
              </Button>
            </Stack>
          </CardContent>
        </Card>
      )}

      {tab === 'timeline' && (
        <Stack spacing={2}>
          {timeline.map((event) => (
            <Card key={event.id}>
              <CardContent>
                <Typography variant="subtitle2">{event.status}</Typography>
                <Typography variant="body2">{event.note}</Typography>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </Box>
  );
}

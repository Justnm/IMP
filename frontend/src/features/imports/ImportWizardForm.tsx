import { useState } from 'react';
import { Box, Button, Grid, TextField } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  customer_id: z.string().min(1),
  vehicle_id: z.string().optional(),
  incoterm: z.string().min(2),
  port_depart: z.string().min(2),
  port_arrivee: z.string().min(2),
});

export type ImportWizardFormValues = z.infer<typeof schema>;

interface Props {
  onComplete: () => void;
}

export function ImportWizardForm({ onComplete }: Props): JSX.Element {
  const [step, setStep] = useState(0);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ImportWizardFormValues>({
    defaultValues: {
      customer_id: '',
      vehicle_id: '',
      incoterm: 'FOB',
      port_depart: '',
      port_arrivee: '',
    },
    resolver: zodResolver(schema),
  });

  const onSubmit = handleSubmit(() => {
    if (step < 2) {
      setStep((prev) => prev + 1);
    }
    onComplete();
  });

  return (
    <Box component="form" onSubmit={onSubmit}>
      <Grid container spacing={2}>
        {step === 0 && (
          <Grid item xs={12} md={6}>
            <Controller
              name="customer_id"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Client"
                  error={Boolean(errors.customer_id)}
                  helperText={errors.customer_id?.message}
                  fullWidth
                />
              )}
            />
          </Grid>
        )}
        {step === 1 && (
          <Grid item xs={12} md={6}>
            <Controller
              name="vehicle_id"
              control={control}
              render={({ field }) => (
                <TextField {...field} label="Véhicule" fullWidth />
              )}
            />
          </Grid>
        )}
        {step === 2 && (
          <>
            <Grid item xs={12} md={4}>
              <Controller
                name="incoterm"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Incoterm"
                    error={Boolean(errors.incoterm)}
                    helperText={errors.incoterm?.message}
                    fullWidth
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Controller
                name="port_depart"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Port de départ"
                    error={Boolean(errors.port_depart)}
                    helperText={errors.port_depart?.message}
                    fullWidth
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Controller
                name="port_arrivee"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Port d\'arrivée"
                    error={Boolean(errors.port_arrivee)}
                    helperText={errors.port_arrivee?.message}
                    fullWidth
                  />
                )}
              />
            </Grid>
          </>
        )}
      </Grid>
      <Box mt={2} display="flex" justifyContent="flex-end">
        <Button type="submit" variant="contained">
          {step === 2 ? 'Terminer' : 'Suivant'}
        </Button>
      </Box>
    </Box>
  );
}

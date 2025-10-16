import { useState } from 'react';
import { Box, Button, Step, StepLabel, Stepper, Typography } from '@mui/material';
import { ImportWizardForm } from '../features/imports/ImportWizardForm';

const STEPS = ['Client', 'Véhicule', 'Transport'];

export function ImportWizardPage(): JSX.Element {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Nouvel import
      </Typography>
      <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
        {STEPS.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      <ImportWizardForm
        onComplete={() => setActiveStep((prev) => Math.min(prev + 1, STEPS.length - 1))}
      />
      {activeStep === STEPS.length - 1 && (
        <Box mt={2}>
          <Button variant="contained" color="primary">
            Créer l&apos;import
          </Button>
        </Box>
      )}
    </Box>
  );
}

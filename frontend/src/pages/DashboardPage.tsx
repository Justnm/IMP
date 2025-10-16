import { useMemo } from 'react';
import { Box, Card, CardContent, Grid, Typography } from '@mui/material';
import { useGetImportsQuery } from '../services/imports';

export function DashboardPage(): JSX.Element {
  const { data } = useGetImportsQuery({ per_page: 5 });

  const grouped = useMemo(() => {
    const counts: Record<string, number> = {};
    data?.data.forEach((imp) => {
      counts[imp.status] = (counts[imp.status] ?? 0) + 1;
    });

    return counts;
  }, [data]);

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Tableau de bord
      </Typography>
      <Grid container spacing={2}>
        {Object.entries(grouped).map(([status, count]) => (
          <Grid item xs={12} md={4} key={status}>
            <Card>
              <CardContent>
                <Typography variant="h6">{status}</Typography>
                <Typography variant="h4">{count}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

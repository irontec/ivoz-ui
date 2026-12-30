import { styled } from '@mui/material';
import { Typography, Grid } from '@mui/material';

interface StyledGroupLegendProps {
  children: React.ReactNode;
  className?: string;
}
export const StyledGroupLegend = styled((props: StyledGroupLegendProps) => {
  const { children, className } = props;
  return (
    <Typography variant='h6' color='inherit' gutterBottom className={className}>
      {children}
    </Typography>
  );
})(() => {
  return {
    marginBottom: '16px',
    paddingBottom: '8px',
    fontSize: '0.9375rem',
    fontWeight: 600,
    color: 'var(--color-title)',
    borderBottom: '1px solid var(--color-border)',
  };
});

interface StyledGroupGridProps {
  children: React.ReactNode;
  className?: string;
}
export const StyledGroupGrid = styled((props: StyledGroupGridProps) => {
  const { children, className } = props;
  return (
    <Grid container spacing={2} className={className}>
      {children}
    </Grid>
  );
})(() => {
  return {
    '& label': {
      fontWeight: 500,
    },
  };
});

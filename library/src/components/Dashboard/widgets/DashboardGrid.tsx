import { styled } from '@mui/material';

const DashboardGrid = styled('section')({
  containerType: 'inline-size',
  display: 'grid',
  gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
  alignContent: 'start',
  gap: 'var(--spacing-md)',

  '& > .widget': {
    gridColumn: '1 / -1',
  },
  '@container (min-width: 560px)': {
    '& > .kpi': {
      gridColumn: 'span 6',
    },
  },
  '@container (min-width: 1100px)': {
    '& > .widget': {
      gridColumn: 'span var(--span)',
    },
  },
  '& > .footnote': {
    gridColumn: '1 / -1',
  },
});

export default DashboardGrid;

import { styled } from '@mui/material';

export const DonutChartRoot = styled('div')({
  position: 'relative',
  display: 'grid',
  placeItems: 'center',
  flexGrow: 1,
  padding: 'var(--spacing-md)',

  '& circle': {
    strokeWidth: 14,
  },
  '& .center': {
    position: 'absolute',
    textAlign: 'center',
  },
  '& .total': {
    fontSize: '24px',
    fontWeight: 700,
  },
  '& .caption': {
    fontSize: '13px',
    color: 'var(--color-text)',
  },
});

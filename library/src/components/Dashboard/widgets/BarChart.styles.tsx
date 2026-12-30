import { styled } from '@mui/material';

export const BarChartRoot = styled('div')({
  display: 'flex',
  gap: 'var(--spacing-sm)',
  flexGrow: 1,
  minHeight: 180,
  padding: 'var(--spacing-md)',

  '& .column': {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'var(--spacing-xs)',
    fontSize: '12px',
    color: 'var(--color-text)',
  },
  '& .track': {
    flexGrow: 1,
    display: 'flex',
    alignItems: 'flex-end',
    paddingTop: 20,
  },
  '& .bar': {
    position: 'relative',
    width: 14,
    borderRadius: 4,
    backgroundColor: 'var(--color-primary)',
  },
  '& .bar .value': {
    position: 'absolute',
    bottom: '100%',
    left: '50%',
    transform: 'translateX(-50%)',
    paddingBottom: 'var(--spacing-xs)',
  },
});

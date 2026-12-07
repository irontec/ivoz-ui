import { styled } from '@mui/material';
import Panel from './Panel';

export const StyledTablePanel = styled(Panel)({
  '& th, & td': {
    paddingInline: 'var(--spacing-md)',
    paddingBlock: '10px',
  },
  '& thead th': {
    fontSize: '13px',
    color: 'var(--color-text)',
  },
  '& tbody tr:last-child > *': {
    border: 0,
  },
});

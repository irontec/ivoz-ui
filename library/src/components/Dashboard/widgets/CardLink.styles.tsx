import { styled } from '@mui/material';
import { Link } from 'react-router-dom';

export const StyledCardLink = styled(Link)({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 'var(--spacing-xs)',
  fontSize: '14px',
  fontWeight: 600,
  textDecoration: 'none',
  color: 'var(--color-primary)',
  whiteSpace: 'nowrap',
});

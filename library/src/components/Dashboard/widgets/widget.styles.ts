import { CSSObject } from '@mui/material';

export const border = '1px solid var(--color-border)';

export const widgetBase: CSSObject = {
  display: 'flex',
  flexDirection: 'column',
  minWidth: 0,
  padding: 0,
  boxShadow: '0 1px 3px rgba(16, 24, 40, 0.05)',
};

export const listRow: CSSObject = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--spacing-sm)',
  padding: 'var(--spacing-sm) var(--spacing-md)',
  fontSize: '14px',

  '& + .item, & + .row': {
    borderTop: border,
  },
  '& .name, & .value': {
    fontWeight: 600,
  },
};

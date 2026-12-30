import { styled } from '@mui/material';
import { widgetBase } from './widget.styles';

export const PanelRoot = styled('div')({
  '&&': widgetBase,

  '& > .header': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 'var(--spacing-sm)',
    padding: 'var(--spacing-md)',
  },
  '& > .header .title': {
    fontFamily: 'var(--font-title)',
    fontSize: '16px',
    fontWeight: 600,
  },
  '& .empty': {
    padding: 'var(--spacing-md)',
    fontSize: '14px',
    color: 'var(--color-text)',
  },
});

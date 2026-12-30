import { styled } from '@mui/material';
import { border, widgetBase } from './widget.styles';

export const KpiCardRoot = styled('div')({
  '&&': {
    ...widgetBase,
    padding: 'var(--spacing-md) var(--spacing-md) 0',
  },

  '& .top': {
    display: 'flex',
    justifyContent: 'space-between',
    gap: 'var(--spacing-md)',
    flexGrow: 1,
  },
  '& .top:last-child': {
    paddingBottom: 'var(--spacing-md)',
  },
  '& .label': {
    fontSize: '12px',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: 'var(--color-text)',
  },
  '& .number': {
    fontSize: '30px',
    fontWeight: 700,
    lineHeight: 1.3,
  },
  '& .detail': {
    fontSize: '13px',
    color: 'var(--color-text)',
  },
  '& .badge': {
    width: 40,
    height: 40,
    flexShrink: 0,
    borderRadius: '8px',
    backgroundColor: 'var(--color-primary)',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  '& .footer': {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: 'var(--spacing-sm)',
    paddingBlock: 'var(--spacing-sm)',
    borderTop: border,
  },
});

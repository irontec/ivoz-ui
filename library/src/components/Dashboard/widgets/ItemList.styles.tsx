import { styled } from '@mui/material';
import { listRow } from './widget.styles';

export const ItemListRoot = styled('ul')({
  listStyle: 'none',
  margin: 0,
  padding: 0,

  '& .item': {
    ...listRow,

    '& .text': {
      flexGrow: 1,
      minWidth: 0,
      overflowWrap: 'anywhere',
    },
    '& .detail': {
      fontSize: '12px',
      color: 'var(--color-text)',
    },
    '& a': {
      color: 'inherit',
      textDecoration: 'none',
    },
  },
  '& .dot': {
    width: 8,
    height: 8,
    flexShrink: 0,
    borderRadius: '50%',
  },
});

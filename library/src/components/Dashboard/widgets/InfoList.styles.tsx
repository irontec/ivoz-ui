import { styled } from '@mui/material';
import { listRow } from './widget.styles';

export const InfoListRoot = styled('dl')({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  flexGrow: 1,

  '& .row': {
    ...listRow,
    flexGrow: 1,
    justifyContent: 'space-between',
    minHeight: 40,

    '& .label': {
      color: 'var(--color-text)',
    },
    '& .value': {
      margin: 0,
      textAlign: 'right',
      overflowWrap: 'anywhere',
    },
  },
});

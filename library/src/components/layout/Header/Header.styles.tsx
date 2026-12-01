import { styled } from '@mui/styles';
import Header from './Header';

export const StyledHeader = styled(Header)(() => {
  const title = {
    fontFamily: 'var(--font-title)',
    fontWeight: 600,
  };

  return {
    display: 'flex',
    alignItems: 'center',
    '& .MuiBreadcrumbs-li:last-child': {
      color: 'var(--color-title)',
      '& p , & a': title,
    },
    '& .back-mobile': {
      display: 'flex',
      alignItems: 'center',
      color: 'var(--color-title)',
      ...title,
    },
  };
});

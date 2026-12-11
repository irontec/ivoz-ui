import { Fade } from '@mui/material';
import { useEffect, useState } from 'react';
import { useStoreState } from 'store';
import { StyledLoadingBar } from './Loading.styles';

const SHOW_DELAY_MS = 250;

export const Loading = (): JSX.Element => {
  const loading = useStoreState((state) => state.api.loading);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!loading) {
      setVisible(false);

      return;
    }

    const timeout = setTimeout(() => setVisible(true), SHOW_DELAY_MS);

    return () => clearTimeout(timeout);
  }, [loading]);

  return (
    <Fade in={visible} timeout={{ enter: 0, exit: 200 }} unmountOnExit>
      <StyledLoadingBar className={visible ? undefined : 'done'} />
    </Fade>
  );
};

export default Loading;

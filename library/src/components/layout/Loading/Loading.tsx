import { Fade } from '@mui/material';
import { useStoreState } from 'store';
import { SHOW_DELAY_MS, StyledLoadingBar } from './Loading.styles';

export const Loading = (): JSX.Element => {
  const loading = useStoreState((state) => state.api.loading);

  return (
    <Fade
      in={loading}
      timeout={{ enter: 0, exit: 200 }}
      style={{ transitionDelay: loading ? `${SHOW_DELAY_MS}ms` : '0ms' }}
      unmountOnExit
    >
      <StyledLoadingBar className={loading ? undefined : 'done'} />
    </Fade>
  );
};

export default Loading;

import { Box, BoxProps, keyframes } from '@mui/material';
import { forwardRef } from 'react';

const grow = keyframes`
  0% { width: 0%; }
  8% { width: 65%; }
  100% { width: 90%; }
`;

export const StyledLoadingBar = forwardRef<HTMLDivElement, BoxProps>(
  (props, ref) => {
    return (
      <Box
        {...props}
        role='progressbar'
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: 3,
          zIndex: 1,
          backgroundColor: 'primary.main',
          animation: `${grow} 10s ease-out forwards`,
          '&.done': {
            animation: 'none',
            width: '100%',
          },
        }}
        ref={ref}
      />
    );
  }
);
StyledLoadingBar.displayName = 'StyledLoadingBar';

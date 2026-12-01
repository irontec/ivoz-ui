import { useMediaQuery, useTheme } from '@mui/material';
import { useStoreActions, useStoreState } from 'store';

export default function useMenuLayout() {
  const { breakpoints } = useTheme();
  const mobile = useMediaQuery(breakpoints.down('sm'));
  const tablet = useMediaQuery(breakpoints.between('sm', 'md'));

  const hidden = useStoreState((state) => state.menu.hidden);
  const desktopVariant = useStoreState((state) => state.menu.variant);
  const tabletVariant = useStoreState((state) => state.menu.tabletVariant);

  const toggleVisibility = useStoreActions(
    (actions) => actions.menu.toggleVisibility
  );
  const toggleDesktopVariant = useStoreActions(
    (actions) => actions.menu.toggleVariant
  );
  const toggleTabletVariant = useStoreActions(
    (actions) => actions.menu.toggleTabletVariant
  );

  let variant = tablet ? tabletVariant : desktopVariant;
  if (mobile) {
    variant = 'expanded';
  }

  const toggle = () => {
    if (mobile) {
      toggleVisibility();
    } else if (tablet) {
      toggleTabletVariant();
    } else {
      toggleDesktopVariant();
    }
  };

  return {
    mobile,
    hidden,
    variant,
    open: mobile ? !hidden : variant === 'expanded',
    toggle,
    toggleVisibility,
  };
}

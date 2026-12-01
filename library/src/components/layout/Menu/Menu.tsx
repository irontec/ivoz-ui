import { Drawer } from '@mui/material';
import MenuContent, { MenuContentProps } from './MenuContent';
import useMenuLayout from './useMenuLayout';

export default function Menu(props: MenuContentProps): JSX.Element | null {
  const { mobile, hidden, toggleVisibility } = useMenuLayout();

  if (!mobile) {
    return <MenuContent {...props} />;
  }

  return (
    <Drawer
      anchor='left'
      open={!hidden}
      onClose={() => {
        toggleVisibility();
      }}
    >
      <MenuContent {...props} />
    </Drawer>
  );
}

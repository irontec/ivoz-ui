import { useState } from 'react';
import { useStoreActions } from 'store';
import AboutDialog from './AboutDialog';

export default function useAccountActions() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const resetAuth = useStoreActions((actions) => actions.auth.resetAll);

  return {
    openAbout: () => setAboutOpen(true),
    logout: () => resetAuth(),
    aboutDialog: (
      <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />
    ),
  };
}

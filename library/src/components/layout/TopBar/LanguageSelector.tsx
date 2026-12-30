import TranslateIcon from '@mui/icons-material/Translate';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  ButtonBase,
  Divider,
  IconButton,
  MenuItem,
  Tooltip,
} from '@mui/material';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyledTopBarMenu } from './TopBarMenu.styles';
import useLanguages from './useLanguages';

interface LanguageSelectorProps {
  compact?: boolean;
}

export default function LanguageSelector(
  props: LanguageSelectorProps
): JSX.Element | null {
  const { compact } = props;
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const { t: translate } = useTranslation();
  const { languages, current, change } = useLanguages();

  if (!languages.length) {
    return null;
  }

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleChange = (locale: string) => {
    handleClose();
    change(locale);
  };

  const toggleProps = {
    'aria-label': translate('Language'),
    'aria-haspopup': 'menu' as const,
    'aria-expanded': open,
    onClick: (event: React.MouseEvent<HTMLElement>) =>
      setAnchorEl(event.currentTarget),
  };

  return (
    <>
      {compact ? (
        <ButtonBase className='language-toggle-compact' {...toggleProps}>
          <TranslateIcon />
          <span className='language-name'>
            {current?.name || translate('Language')}
          </span>
          <ExpandMoreIcon />
        </ButtonBase>
      ) : (
        <Tooltip title={translate('Language')}>
          <IconButton className='language-toggle' {...toggleProps}>
            <TranslateIcon />
          </IconButton>
        </Tooltip>
      )}
      <StyledTopBarMenu
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: compact ? 'left' : 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: compact ? 'left' : 'right',
        }}
        open={open}
        onClose={handleClose}
      >
        {languages.map(({ name, locale }) => (
          <MenuItem
            key={locale}
            className='language-option'
            selected={locale === current?.locale}
            onClick={() => handleChange(locale)}
          >
            {name}
          </MenuItem>
        ))}
      </StyledTopBarMenu>
      {!compact && (
        <Divider className='language-divider' orientation='vertical' />
      )}
    </>
  );
}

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

  const { t } = useTranslation();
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

  return (
    <>
      {compact ? (
        <ButtonBase
          className='language-toggle-compact'
          aria-label={t('Language')}
          aria-haspopup='menu'
          aria-expanded={open}
          onClick={(event) => setAnchorEl(event.currentTarget)}
        >
          <TranslateIcon />
          <span className='language-name'>
            {current?.name || t('Language')}
          </span>
          <ExpandMoreIcon className='language-chevron' />
        </ButtonBase>
      ) : (
        <Tooltip title={t('Language')}>
          <IconButton
            className='language-toggle'
            aria-label={t('Language')}
            aria-haspopup='menu'
            aria-expanded={open}
            onClick={(event) => setAnchorEl(event.currentTarget)}
          >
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

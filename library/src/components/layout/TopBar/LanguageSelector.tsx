import TranslateIcon from '@mui/icons-material/Translate';
import { Divider, IconButton, MenuItem, Tooltip } from '@mui/material';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useStoreState } from '../../../store';
import _ from '../../../services/translations/translate';
import { StyledTopBarMenu } from './TopBarMenu.styles';

export default function LanguageSelector(): JSX.Element | null {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const languages = useStoreState((state) => state.i18n.languages);

  if (!languages.length) {
    return null;
  }

  const normalize = (locale = '') => locale.replace('_', '-').toLowerCase();
  const baseLanguage = (locale = '') => normalize(locale).split('-')[0];

  const current =
    languages.find(
      ({ locale }) => normalize(locale) === normalize(i18n.language)
    ) ||
    languages.find(
      ({ locale }) => baseLanguage(locale) === baseLanguage(i18n.language)
    );

  const code = (locale: string) => {
    const regions = languages.filter(
      (lang) => baseLanguage(lang.locale) === baseLanguage(locale)
    );

    return (
      regions.length > 1 ? normalize(locale) : baseLanguage(locale)
    ).toUpperCase();
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleChange = (locale: string) => {
    handleClose();
    i18n.changeLanguage(locale);
    navigate(0);
  };

  return (
    <>
      <Tooltip title={_('Language')}>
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
      <StyledTopBarMenu
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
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
            <span>{name}</span>
            <span className='language-code'>({code(locale)})</span>
          </MenuItem>
        ))}
      </StyledTopBarMenu>
      <Divider className='language-divider' orientation='vertical' />
    </>
  );
}

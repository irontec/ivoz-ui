import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useStoreState } from '../../../store';

const normalize = (locale = '') => locale.replace('_', '-').toLowerCase();
const baseLanguage = (locale = '') => normalize(locale).split('-')[0];

export default function useLanguages() {
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  const languages = useStoreState((state) => state.i18n.languages);

  const current =
    languages.find(
      ({ locale }) => normalize(locale) === normalize(i18n.language)
    ) ||
    languages.find(
      ({ locale }) => baseLanguage(locale) === baseLanguage(i18n.language)
    );

  const change = (locale: string) => {
    i18n.changeLanguage(locale);
    navigate(0);
  };

  return { languages, current, change };
}

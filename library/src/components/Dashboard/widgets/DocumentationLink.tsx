import { useTranslation } from 'react-i18next';
import _ from '../../../services/translations/translate';
import { StyledDocumentationLink } from './DocumentationLink.styles';

export default function DocumentationLink({
  href,
}: {
  href: string;
}): JSX.Element {
  const { i18n } = useTranslation();

  return (
    <StyledDocumentationLink
      className='footnote'
      href={href.replace('${language}', i18n.resolvedLanguage || 'en')}
      target='_blank'
      rel='noreferrer'
    >
      {_('Documentation')}
    </StyledDocumentationLink>
  );
}

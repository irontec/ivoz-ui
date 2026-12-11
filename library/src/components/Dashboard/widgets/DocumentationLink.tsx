import _ from '../../../services/translations/translate';

export default function DocumentationLink({
  href,
}: {
  href: string;
}): JSX.Element {
  return (
    <a className='footnote' href={href}>
      {_('Documentation')}
    </a>
  );
}

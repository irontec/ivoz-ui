import { CSSProperties, ReactNode } from 'react';
import CardLink, { CardLinkProps } from './CardLink';
import { PanelRoot } from './Panel.styles';

export interface PanelProps {
  title: ReactNode;
  link?: CardLinkProps;
  span?: number;
  testId?: string;
  className?: string;
  children: ReactNode;
}

export default function Panel(props: PanelProps): JSX.Element {
  const { title, link, span = 12, testId, className, children } = props;

  return (
    <PanelRoot
      className={['card widget panel', className].filter(Boolean).join(' ')}
      style={{ '--span': span } as CSSProperties}
      data-testid={testId}
    >
      <div className='header'>
        <div className='title'>{title}</div>
        {link && <CardLink {...link} />}
      </div>
      {children}
    </PanelRoot>
  );
}

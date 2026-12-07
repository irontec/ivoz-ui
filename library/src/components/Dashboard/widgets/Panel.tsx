import { CSSProperties, ReactNode } from 'react';
import CardLink, { CardLinkProps } from './CardLink';

export interface PanelProps {
  title: ReactNode;
  link?: CardLinkProps;
  span?: number;
  testId?: string;
  children: ReactNode;
}

export default function Panel(props: PanelProps): JSX.Element {
  const { title, link, span = 12, testId, children } = props;

  return (
    <div
      className='card widget panel'
      style={{ '--span': span } as CSSProperties}
      data-testid={testId}
    >
      <div className='header'>
        <div className='title'>{title}</div>
        {link && <CardLink {...link} />}
      </div>
      {children}
    </div>
  );
}

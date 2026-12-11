import { CSSProperties, ReactNode } from 'react';
import CardLink, { CardLinkProps } from './CardLink';
import Detail from './Detail';

export interface KpiCardProps {
  label: ReactNode;
  value: ReactNode;
  Icon: React.ComponentType;
  detail?: ReactNode;
  link?: CardLinkProps;
  span?: number;
  testId?: string;
}

export default function KpiCard(props: KpiCardProps): JSX.Element {
  const { label, value, Icon, detail, link, span = 3, testId } = props;

  return (
    <div
      className='card widget kpi'
      style={{ '--span': span } as CSSProperties}
      data-testid={testId}
    >
      <div className='top'>
        <div>
          <div className='label'>{label}</div>
          <div className='number'>{value}</div>
          <Detail>{detail}</Detail>
        </div>
        <div className='badge'>
          <Icon />
        </div>
      </div>
      {link && (
        <div className='footer'>
          <CardLink {...link} />
        </div>
      )}
    </div>
  );
}

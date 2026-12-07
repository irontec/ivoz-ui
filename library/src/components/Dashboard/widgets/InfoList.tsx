import { ReactNode } from 'react';

export interface InfoRow {
  key: string;
  label: ReactNode;
  value: ReactNode;
}

export default function InfoList({ rows }: { rows: InfoRow[] }): JSX.Element {
  return (
    <dl className='rows'>
      {rows.map(({ key, label, value }) => (
        <div className='row' key={key}>
          <dt className='label'>{label}</dt>
          <dd className='value'>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

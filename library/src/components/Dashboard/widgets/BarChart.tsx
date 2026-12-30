import { ReactNode } from 'react';
import { BarChartRoot } from './BarChart.styles';

export interface Bar {
  key: string;
  label: ReactNode;
  value: number;
}

export default function BarChart({ bars }: { bars: Bar[] }): JSX.Element {
  const max = Math.max(1, ...bars.map(({ value }) => value));

  return (
    <BarChartRoot className='bars'>
      {bars.map(({ key, label, value }) => (
        <div className='column' key={key}>
          <div className='track'>
            <div className='bar' style={{ height: `${(value / max) * 100}%` }}>
              <span className='value'>{value}</span>
            </div>
          </div>
          <div>{label}</div>
        </div>
      ))}
    </BarChartRoot>
  );
}

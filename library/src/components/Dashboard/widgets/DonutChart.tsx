import { ReactNode } from 'react';
import { CircleChart } from '../CircleChart';
import ItemList from './ItemList';

export interface DonutSegment {
  key: string;
  color: string;
  label: ReactNode;
  value: number;
}

export interface DonutChartProps {
  segments: DonutSegment[];
  total: ReactNode;
  caption: ReactNode;
}

const SIZE = 160;

export default function DonutChart(props: DonutChartProps): JSX.Element {
  const { segments, total, caption } = props;
  const sum = segments.reduce((acc, { value }) => acc + value, 0);
  const ring = sum
    ? segments
        .filter(({ value }) => value)
        .map(({ key, color, value }) => ({
          key,
          color,
          percentage: `${(value / sum) * 100}%`,
        }))
    : [{ key: 'empty', color: 'var(--color-button)', percentage: '100%' }];

  return (
    <>
      <div className='donut'>
        <CircleChart
          data={ring}
          width={SIZE}
          height={SIZE}
          offsetX={SIZE / 2}
          offsetY={SIZE / 2}
          radio={SIZE / 2 - 10}
        />
        <div className='center'>
          <div className='total'>{total}</div>
          <div className='caption'>{caption}</div>
        </div>
      </div>
      <ItemList items={segments} />
    </>
  );
}

import { ReactNode } from 'react';
import { CircleChart } from '../CircleChart';
import { DonutChartRoot } from './DonutChart.styles';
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

const EMPTY_RING = [{ color: 'var(--color-button)', percentage: '100%' }];

function getRing(segments: DonutSegment[]) {
  const sum = segments.reduce((acc, { value }) => acc + value, 0);
  if (!sum) {
    return EMPTY_RING;
  }

  return segments.map(({ color, value }) => ({
    color,
    percentage: `${(value / sum) * 100}%`,
  }));
}

export default function DonutChart(props: DonutChartProps): JSX.Element {
  const { segments, total, caption } = props;
  const ring = getRing(segments);

  return (
    <>
      <DonutChartRoot className='donut'>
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
      </DonutChartRoot>
      <ItemList items={segments} />
    </>
  );
}

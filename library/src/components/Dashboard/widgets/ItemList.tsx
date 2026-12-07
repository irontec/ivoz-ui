import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Detail from './Detail';

export interface Item {
  key: string;
  color: string;
  label: ReactNode;
  detail?: ReactNode;
  value?: ReactNode;
  to?: string;
}

export default function ItemList({ items }: { items: Item[] }): JSX.Element {
  return (
    <ul className='items'>
      {items.map(({ key, color, label, detail, value, to }) => (
        <li className='item' key={key}>
          <span className='dot' style={{ backgroundColor: color }} />
          <div className='text'>
            <div className='name'>
              {to ? <Link to={to}>{label}</Link> : label}
            </div>
            <Detail>{detail}</Detail>
          </div>
          {value !== undefined && <div className='value'>{value}</div>}
        </li>
      ))}
    </ul>
  );
}

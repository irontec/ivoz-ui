import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ItemListRoot } from './ItemList.styles';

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
    <ItemListRoot className='items'>
      {items.map(({ key, color, label, detail, value, to }) => (
        <li className='item' key={key}>
          <span className='dot' style={{ backgroundColor: color }} />
          <div className='text'>
            <div className='name'>
              {to ? <Link to={to}>{label}</Link> : label}
            </div>
            {detail !== undefined && <div className='detail'>{detail}</div>}
          </div>
          {value !== undefined && <div className='value'>{value}</div>}
        </li>
      ))}
    </ItemListRoot>
  );
}

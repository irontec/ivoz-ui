import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export interface CardLinkProps {
  to: string;
  label: ReactNode;
}

export default function CardLink({ to, label }: CardLinkProps): JSX.Element {
  return (
    <Link to={to} className='link'>
      {label}
      <ArrowForwardIcon fontSize='small' />
    </Link>
  );
}

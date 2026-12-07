import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { ReactNode } from 'react';
import { StyledCardLink } from './CardLink.styles';

export interface CardLinkProps {
  to: string;
  label: ReactNode;
}

export default function CardLink({ to, label }: CardLinkProps): JSX.Element {
  return (
    <StyledCardLink to={to}>
      {label}
      <ArrowForwardIcon fontSize='small' />
    </StyledCardLink>
  );
}

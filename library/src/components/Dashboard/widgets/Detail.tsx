import { ReactNode } from 'react';

export default function Detail({
  children,
}: {
  children: ReactNode;
}): JSX.Element | null {
  if (!children && children !== 0) {
    return null;
  }

  return <div className='detail'>{children}</div>;
}

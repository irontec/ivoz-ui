import AccountBadge from './AccountBadge';
import { AccountSlots } from './AccountSlots';

interface AccountAvatarProps {
  username: string;
  accountBadge?: AccountSlots['accountBadge'];
}

export default function AccountAvatar(props: AccountAvatarProps): JSX.Element {
  const { username, accountBadge } = props;

  return (
    <AccountBadge color={accountBadge?.color}>
      <span className='account-avatar' aria-hidden='true'>
        {username.substring(0, 2).toUpperCase()}
      </span>
    </AccountBadge>
  );
}

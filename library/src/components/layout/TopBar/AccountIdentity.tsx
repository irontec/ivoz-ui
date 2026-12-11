import AccountAvatar from './AccountAvatar';
import { AccountSlots } from './AccountSlots';

interface AccountIdentityProps {
  username: string;
  accountBadge?: AccountSlots['accountBadge'];
}

export default function AccountIdentity(
  props: AccountIdentityProps
): JSX.Element {
  const { username, accountBadge } = props;

  return (
    <>
      <AccountAvatar username={username} accountBadge={accountBadge} />
      <span className='account-name'>{username}</span>
    </>
  );
}

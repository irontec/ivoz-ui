import { AccountSlots } from './AccountSlots';

interface AccountIdentityProps {
  username: string;
  renderAvatar?: AccountSlots['renderAvatar'];
}

export default function AccountIdentity(
  props: AccountIdentityProps
): JSX.Element {
  const { username, renderAvatar } = props;

  const avatar = (
    <span className='account-avatar' aria-hidden='true'>
      {username.substring(0, 2).toUpperCase()}
    </span>
  );

  return (
    <>
      {renderAvatar ? renderAvatar(avatar) : avatar}
      <span className='account-name'>{username}</span>
    </>
  );
}

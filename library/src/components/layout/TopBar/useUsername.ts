import { useStoreState } from 'store';
import parseJwt from '../parseJwt';

export default function useUsername(): string {
  const token = useStoreState((state) => state.auth.token as string);

  return parseJwt(token).username;
}

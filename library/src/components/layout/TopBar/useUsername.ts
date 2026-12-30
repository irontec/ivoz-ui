import { useStoreState } from 'store';

const UNKNOWN = 'unknown';

const getTokenUsername = (token: string | null): string => {
  if (!token) {
    return UNKNOWN;
  }

  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );

    return String(JSON.parse(jsonPayload).username ?? UNKNOWN);
  } catch {
    return UNKNOWN;
  }
};

export default function useUsername(): string {
  const token = useStoreState((state) => state.auth.token);

  return getTokenUsername(token);
}

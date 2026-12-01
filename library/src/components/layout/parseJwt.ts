const UNKNOWN = { username: 'unknown' };

export default function parseJwt(token: string): { username: string } {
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
        .map(function (c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join('')
    );
    const payload = JSON.parse(jsonPayload);

    return {
      ...payload,
      username: String(payload.username ?? UNKNOWN.username),
    };
  } catch {
    return UNKNOWN;
  }
}

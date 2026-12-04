export default function isCurrentPath(pathname: string, path: string): boolean {
  const clean = (value: string) =>
    value.replace(/\/{2,}/g, '/').replace(/(.)\/$/, '$1');

  const current = clean(pathname);
  const target = clean(`${process.env.BASE_URL || ''}/${path}`);

  if (current === target) {
    return true;
  }

  return clean(`/${path}`) !== '/' && current.startsWith(`${target}/`);
}

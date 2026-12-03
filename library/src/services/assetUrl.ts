export default function assetUrl(path: string): string {
  const baseUrl = process.env.BASE_URL || '/';

  return `${baseUrl.replace(/\/$/, '')}/assets/${path}`;
}

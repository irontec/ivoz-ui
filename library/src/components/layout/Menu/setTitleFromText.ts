export default function setTitleFromText(
  element: HTMLElement | null,
  enabled: boolean
): void {
  if (!element) {
    return;
  }

  const text = element.querySelector('.MuiListItemText-root')?.textContent;
  if (enabled && text) {
    element.title = text;
  } else {
    element.removeAttribute('title');
  }
}

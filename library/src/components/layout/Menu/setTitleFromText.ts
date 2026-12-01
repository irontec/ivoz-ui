export default function setTitleFromText(
  element: HTMLElement | null,
  collapsed: boolean
): void {
  if (!element) {
    return;
  }

  const label = element.querySelector<HTMLElement>('.MuiListItemText-primary');
  const text = label?.textContent;
  const truncated = !!label && label.scrollWidth > label.clientWidth;

  if (text && (collapsed || truncated)) {
    element.title = text;
  } else {
    element.removeAttribute('title');
  }
}

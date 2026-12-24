export const scrollToForm = (element: HTMLElement | null): void => {
  element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

let status: HTMLElement | undefined;

let ready = false;

export const announce = (message: string): void => {
  if (!status) {
    status = document.createElement('div');
    status.setAttribute('role', 'status');
    status.className = 'sr-only';
    document.body.append(status);
  }
  status.textContent = message;
};

export const initCopyButtons = (): void => {
  if (ready) return;
  ready = true;
  document.addEventListener('click', async (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('[data-copy]');
    if (!button) return;
    const source = button.closest('[data-code]')?.querySelector('code');
    if (!source) return;
    try {
      await navigator.clipboard.writeText(source.textContent ?? '');
      button.setAttribute('data-copied', '');
      announce('Copied to clipboard');
      setTimeout(() => button.removeAttribute('data-copied'), 1600);
    } catch {
      announce('Copy failed. Select the text to copy it.');
    }
  });
};

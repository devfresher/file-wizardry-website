interface PagefindResult {
  url: string;
  excerpt: string;
  meta: { title?: string };
}

interface Pagefind {
  init(): Promise<void>;
  debouncedSearch(query: string, options: object, wait: number): Promise<{ results: { data(): Promise<PagefindResult> }[] } | null>;
}

export const cleanUrl = (url: string) => url.replace(/\.html(?=$|#)/, '').replace(/\/index(?=$|#)/, '') || '/';

export const initSearch = (): void => {
  const dialog = document.getElementById('search-dialog') as HTMLDialogElement | null;
  if (!dialog) return;
  const input = dialog.querySelector<HTMLInputElement>('[data-search-input]')!;
  const results = dialog.querySelector<HTMLUListElement>('[data-search-results]')!;
  const status = dialog.querySelector<HTMLElement>('[data-search-status]')!;
  const version = document.querySelector<HTMLElement>('[data-docs-version]')?.dataset.docsVersion ?? 'v3';
  dialog.querySelector('[data-search-version]')!.textContent = version;

  const shortcut = /Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘K' : 'Ctrl K';
  document.querySelectorAll('[data-search-shortcut]').forEach((key) => (key.textContent = shortcut));

  let pagefind: Promise<Pagefind> | undefined;
  let trigger: HTMLElement | null = null;

  const load = () => {
    const path = '/pagefind/pagefind.js';
    pagefind ??= import(/* @vite-ignore */ path).then(async (module: Pagefind) => {
      await module.init();
      return module;
    });
    return pagefind;
  };

  const open = (from: HTMLElement | null) => {
    if (dialog.open) return;
    trigger = from;
    dialog.showModal();
    input.select();
    load().catch(() => {
      status.textContent = import.meta.env.DEV
        ? 'Search is available in the production build. Run npm run build and npm run preview.'
        : 'Search could not be loaded. Try again later.';
    });
  };

  document.querySelectorAll<HTMLElement>('[data-search-open]').forEach((button) => button.addEventListener('click', () => open(button)));
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      open(document.activeElement as HTMLElement | null);
    }
  });
  dialog.querySelector('[data-search-close]')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => trigger?.focus());

  input.addEventListener('input', async () => {
    const query = input.value.trim();
    if (!query) {
      results.replaceChildren();
      status.textContent = '';
      return;
    }
    let engine: Pagefind;
    try {
      engine = await load();
    } catch {
      return;
    }
    const search = await engine.debouncedSearch(query, { filters: { version } }, 150);
    if (!search) return;
    const found = await Promise.all(search.results.slice(0, 8).map((result) => result.data()));
    if (input.value.trim() !== query) return;
    status.textContent = found.length ? `${search.results.length} ${search.results.length === 1 ? 'result' : 'results'}` : `No results for “${query}”.`;
    results.replaceChildren(
      ...found.map((result) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = cleanUrl(result.url);
        const title = document.createElement('span');
        title.className = 'block font-medium';
        title.textContent = result.meta.title ?? link.href;
        const excerpt = document.createElement('span');
        excerpt.className = 'mt-0.5 block text-sm text-muted';
        // Pagefind escapes the page text and only adds <mark> tags.
        excerpt.innerHTML = result.excerpt;
        link.append(title, excerpt);
        item.append(link);
        return item;
      }),
    );
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const links = [...results.querySelectorAll('a')];
    if (!links.length) return;
    event.preventDefault();
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    const next = event.key === 'ArrowDown' ? Math.min(index + 1, links.length - 1) : index - 1;
    (next < 0 ? input : links[next]).focus();
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') results.querySelector('a')?.click();
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
    }
  });
};

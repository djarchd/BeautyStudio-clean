const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function getAppRoutePath(pathname = window.location.pathname): string {
  if (!BASE_PATH) return pathname;
  if (pathname === BASE_PATH || pathname === `${BASE_PATH}/`) return '/';
  return pathname.startsWith(`${BASE_PATH}/`) ? pathname.slice(BASE_PATH.length) : pathname;
}

export function withBasePath(path: string): string {
  if (!BASE_PATH || !path.startsWith('/') || path.startsWith('//')) return path;
  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}

export function applyBasePath(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[href^="/"], [src^="/"]').forEach(element => {
    for (const attribute of ['href', 'src']) {
      const value = element.getAttribute(attribute);
      if (value?.startsWith('/')) element.setAttribute(attribute, withBasePath(value));
    }
  });

  root.querySelectorAll<HTMLElement>('[style]').forEach(element => {
    const style = element.getAttribute('style');
    if (!style) return;

    const updatedStyle = style.replace(
      /url\((['"]?)(\/[^'")]+)\1\)/g,
      (_match, quote: string, path: string) => `url(${quote}${withBasePath(path)}${quote})`
    );
    if (updatedStyle !== style) element.setAttribute('style', updatedStyle);
  });
}

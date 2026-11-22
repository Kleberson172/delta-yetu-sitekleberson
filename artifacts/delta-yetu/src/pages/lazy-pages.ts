const pageLoaders = {
  '/': () => import('./home'),
  '/sobre': () => import('./about'),
  '/servicos': () => import('./services'),
  '/servicos/:slug': () => import('./service-category'),
  '/projetos': () => import('./projects'),
  '/contacto': () => import('./contact'),
};

export function prefetchPageForPath(path: string) {
  const normalizedPath = path.split(/[?#]/, 1)[0].replace(/\/$/, '') || '/';
  const loader = pageLoaders[normalizedPath as keyof typeof pageLoaders];
  if (loader) return loader();
  if (/^\/servicos\/[^/]+$/.test(normalizedPath)) {
    return pageLoaders['/servicos/:slug']();
  }
  return Promise.resolve(null);
}

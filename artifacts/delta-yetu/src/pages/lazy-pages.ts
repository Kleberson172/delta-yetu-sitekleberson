const pageLoaders = {
  '/': () => import('./home'),
  '/sobre': () => import('./about'),
  '/servicos': () => import('./services'),
  '/projetos': () => import('./projects'),
  '/contacto': () => import('./contact'),
};

export function prefetchPageForPath(path: string) {
  const normalizedPath = path.replace(/\/$/, '') || '/';
  const loader = pageLoaders[normalizedPath as keyof typeof pageLoaders];
  return loader ? loader() : Promise.resolve(null);
}

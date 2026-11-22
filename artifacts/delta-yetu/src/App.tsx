import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import {
  Link,
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { prefetchPageForPath } from '@/pages/lazy-pages';
import { phone, phoneLink, email, consultationLink } from '@/data/site';

const queryClient = new QueryClient();
const INTRO_SESSION_KEY = 'delta-yetu-home-intro-complete';

const HomePage = lazy(() => import('@/pages/home'));
const AboutPage = lazy(() => import('@/pages/about'));
const ServicesPage = lazy(() => import('@/pages/services'));
const ServiceCategoryPage = lazy(() => import('@/pages/service-category'));
const ProjectsPage = lazy(() => import('@/pages/projects'));
const ContactPage = lazy(() => import('@/pages/contact'));

type IntroPhase = 'hidden' | 'preload' | 'reveal' | 'reduced';
type TransitionPhase = 'hidden' | 'cover' | 'uncover';

function safeHasSeenIntro() {
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
  } catch {
    // Session storage can be unavailable in privacy-restricted browsers.
  }
}

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand ${footer ? 'brand-footer' : ''}`}
      aria-label="Delta Yetu, página inicial"
      data-testid="link-brand"
    >
      <span className="brand-mark" aria-hidden="true">dy</span>
      <span className="brand-copy"><strong>delta yetu</strong><small>arquitectura &amp; serviços</small></span>
    </Link>
  );
}

function Header() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const navItems = [
    { label: 'Início', path: '/' },
    { label: 'Sobre Nós', path: '/sobre' },
    { label: 'Serviços', path: '/servicos' },
    { label: 'Projectos', path: '/projetos' },
    { label: 'Contacto', path: '/contacto' },
  ];

  return (
    <header className="site-header">
      <Brand />
      <nav className={`main-nav ${open ? 'nav-open' : ''}`} aria-label="Navegação principal">
        {navItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            onClick={() => setOpen(false)}
            className={
              location === item.path ||
              (item.path === '/servicos' && location.startsWith('/servicos/'))
                ? 'nav-link active'
                : 'nav-link'
            }
            data-testid={`link-nav-${item.label.toLowerCase().replaceAll(' ', '-')}`}
          >
            {item.label}
          </Link>
        ))}
        <a
          href={consultationLink}
          className="nav-consult"
          onClick={() => setOpen(false)}
          target="_blank"
          rel="noreferrer"
          data-testid="link-consult-header"
        >
          Consultar <ArrowRight size={15} />
        </a>
      </nav>
      <div className="header-tools">
        <a className="round-tool" href={`tel:${phoneLink}`} aria-label="Ligar para Delta Yetu" data-testid="link-phone-header">
          <Phone size={14} />
        </a>
        <a className="round-tool" href={`mailto:${email}`} aria-label="Enviar email" data-testid="link-email-header">
          <Mail size={14} />
        </a>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          data-testid="button-mobile-menu"
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Brand footer />
        <div className="footer-action-stack">
          <a href={`tel:${phoneLink}`} className="footer-contact" data-testid="link-footer-phone">
            <Phone size={16} />{phone}
          </a>
          <a href="https://wa.me/244912405507" className="footer-whatsapp" target="_blank" rel="noreferrer" data-testid="link-footer-whatsapp">
            WhatsApp
          </a>
        </div>
        <a href={`mailto:${email}`} className="footer-contact" data-testid="link-footer-email">
          <Mail size={16} />{email}
        </a>
        <p className="footer-address">
          <MapPin size={16} />Morada: House A7, 3º Andar,<br />Bairro São Paulo — Luanda, Angola
        </p>
        <div className="socials">
          <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer" data-testid="link-instagram">ig</a>
          <a href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noreferrer" data-testid="link-facebook">f</a>
          <a href="https://www.youtube.com/" aria-label="YouTube" target="_blank" rel="noreferrer" data-testid="link-youtube">▶</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Delta Yetu. Todos os direitos reservados.</span>
        <div>
          <a href="mailto:geral@deltayetu.com?subject=Pol%C3%ADtica%20de%20Privacidade">Política de Privacidade</a>
          <i />{' '}
          <a href="mailto:geral@deltayetu.com?subject=Termos%20e%20Condi%C3%A7%C3%B5es">Termos e Condições</a>
        </div>
        <a
          className="back-top"
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          data-testid="button-back-to-top"
        >
          <ArrowUpRight size={15} /> Voltar ao topo
        </a>
      </div>
    </footer>
  );
}

function RouteReady({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady();
  }, [onReady]);
  return null;
}

function Router({
  onReady,
  introComplete,
  reducedMotion,
}: {
  onReady: () => void;
  introComplete: boolean;
  reducedMotion: boolean;
}) {
  const [location] = useLocation();
  return (
    <>
      <Switch>
        <Route path="/">
          <HomePage introComplete={introComplete} reducedMotion={reducedMotion} />
        </Route>
        <Route path="/sobre"><AboutPage /></Route>
        <Route path="/servicos"><ServicesPage /></Route>
        <Route path="/servicos/:slug"><ServiceCategoryPage /></Route>
        <Route path="/projetos"><ProjectsPage /></Route>
        <Route path="/contacto"><ContactPage /></Route>
        <Route component={NotFound} />
      </Switch>
      <RouteReady key={location} onReady={onReady} />
    </>
  );
}

function isHomePath(path: string) {
  return path.split('?')[0].split('#')[0].replace(/\/$/, '') === '';
}

function TileCurtain({
  phase,
  mobile,
}: {
  phase: Exclude<IntroPhase, 'hidden'> | Exclude<TransitionPhase, 'hidden'>;
  mobile: boolean;
}) {
  const columns = mobile ? 4 : 8;
  const rows = mobile ? 8 : 5;
  const tileCount = columns * rows;
  const isIntro = phase === 'preload' || phase === 'reveal' || phase === 'reduced';
  const orderedTiles = Array.from({ length: tileCount }, (_, index) => {
    const row = Math.floor(index / columns);
    const column = index % columns;
    return {
      key: index,
      delay: (rows - 1 - row) * columns + column,
      variation: (row * 17 + column * 11) % 4,
    };
  });

  return (
    <div
      className={`tile-curtain tile-curtain--${phase} ${isIntro ? 'tile-curtain-intro' : 'tile-curtain-route'}`}
      aria-hidden="true"
    >
      {phase === 'preload' && <div className="curtain-brand">delta yetu</div>}
      {phase === 'reduced' && <div className="curtain-fade-surface" />}
      {phase !== 'reduced' && (
        <div
          className="curtain-grid"
          style={{ '--curtain-columns': columns, '--curtain-rows': rows } as CSSProperties}
        >
          {orderedTiles.map((tile) => {
            let delay = 0;
            if (phase === 'reveal') delay = tile.delay * (mobile ? 25 : 48) + tile.variation * (mobile ? 4 : 10);
            if (phase === 'cover') delay = tile.delay * (mobile ? 6 : 8);
            if (phase === 'uncover') delay = (tileCount - 1 - tile.delay) * (mobile ? 7 : 8);
            return (
              <span
                key={tile.key}
                className="curtain-tile"
                style={{ animationDelay: `${delay}ms` }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

function Layout() {
  const [location, setLocation] = useLocation();
  const preferredMotion = useReducedMotion();
  const reducedMotion = preferredMotion ?? window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [introPhase, setIntroPhase] = useState<IntroPhase>(() => {
    if (typeof window === 'undefined') return 'hidden';
    const isHome = isHomePath(window.location.pathname);
    if (!isHome || safeHasSeenIntro()) return 'hidden';
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'reduced' : 'preload';
  });
  const [introZoom, setIntroZoom] = useState(false);
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>('hidden');
  const [readyLocation, setReadyLocation] = useState('');
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 760px)').matches);
  const transitionBusy = useRef(false);
  const transitionTimers = useRef<number[]>([]);
  const routeWatchdog = useRef<number | null>(null);
  const introDeadline = useRef(0);
  const pendingRoutePath = useRef<string | null>(null);

  const markRouteReady = useCallback(() => setReadyLocation(location), [location]);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 760px)');
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useLayoutEffect(() => {
    if (introPhase === 'hidden') return;
    if (introDeadline.current === 0) introDeadline.current = Date.now() + 4000;
    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    let revealTimer = 0;
    let finishTimer = 0;
    let watchdog = 0;
    let disposed = false;
    let revealStarted = false;

    const finishIntro = () => {
      if (disposed) return;
      window.clearTimeout(revealTimer);
      window.clearTimeout(finishTimer);
      window.clearTimeout(watchdog);
      introDeadline.current = 0;
      markIntroSeen();
      setIntroPhase('hidden');
      setIntroZoom(false);
    };

    if (introPhase === 'reduced') {
      finishTimer = window.setTimeout(finishIntro, 200);
      watchdog = window.setTimeout(finishIntro, Math.max(0, introDeadline.current - Date.now()));
    } else if (introPhase === 'preload') {
      watchdog = window.setTimeout(finishIntro, Math.max(0, introDeadline.current - Date.now()));
      const beginReveal = () => {
        if (disposed || introPhase !== 'preload' || revealStarted) return;
        revealStarted = true;
        window.clearTimeout(revealTimer);
        setIntroZoom(true);
        revealTimer = window.setTimeout(() => {
          if (disposed) return;
          setIntroPhase('reveal');
        }, 180);
      };
      const heroImage = new Image();
      heroImage.onload = beginReveal;
      heroImage.onerror = beginReveal;
      heroImage.src = '/images/portfolio/moradia-moderna-entardecer.webp';
      revealTimer = window.setTimeout(beginReveal, mobile ? 900 : 1400);
    } else if (introPhase === 'reveal') {
      finishTimer = window.setTimeout(finishIntro, mobile ? 1250 : 2300);
      watchdog = window.setTimeout(finishIntro, Math.max(0, introDeadline.current - Date.now()));
    }

    return () => {
      disposed = true;
      window.clearTimeout(revealTimer);
      window.clearTimeout(finishTimer);
      window.clearTimeout(watchdog);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
    };
  }, [introPhase, mobile]);

  useLayoutEffect(() => {
    if (transitionPhase === 'hidden') return;
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [transitionPhase]);

  useEffect(() => () => {
    transitionTimers.current.forEach((timer) => window.clearTimeout(timer));
  }, []);

  useEffect(() => {
    if (
      transitionPhase !== 'cover' ||
      !pendingRoutePath.current ||
      readyLocation !== location ||
      window.location.pathname !== pendingRoutePath.current
    ) return;
    if (routeWatchdog.current !== null) {
      window.clearTimeout(routeWatchdog.current);
      routeWatchdog.current = null;
    }
    requestAnimationFrame(() => requestAnimationFrame(() => setTransitionPhase('uncover')));
  }, [location, readyLocation, transitionPhase]);

  useEffect(() => {
    if (transitionPhase !== 'uncover') return;
    const timer = window.setTimeout(() => {
      setTransitionPhase('hidden');
      transitionBusy.current = false;
      pendingRoutePath.current = null;
      if (routeWatchdog.current !== null) {
        window.clearTimeout(routeWatchdog.current);
        routeWatchdog.current = null;
      }
    }, mobile ? 390 : 600);
    transitionTimers.current.push(timer);
    return () => window.clearTimeout(timer);
  }, [mobile, transitionPhase]);

  useEffect(() => {
    if (readyLocation !== location) return;
    const hash = window.location.hash;
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      target?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [location, readyLocation, reducedMotion]);

  useLayoutEffect(() => {
    if (
      readyLocation !== location ||
      introPhase !== 'hidden' ||
      transitionPhase !== 'hidden'
    ) return;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('.hero-image, .section-frame, .consult-band'),
    );
    if (reducedMotion || !('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('motion-reveal', 'motion-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('motion-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    sections.forEach((section) => {
      section.classList.add('motion-reveal');
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, [location, readyLocation, reducedMotion, introPhase, transitionPhase]);

  const beginNavigation = useCallback((target: string) => {
    if (transitionBusy.current) return;
    if (reducedMotion) {
      setLocation(target);
      return;
    }
    transitionBusy.current = true;
    pendingRoutePath.current = new URL(target, window.location.href).pathname;
    setTransitionPhase('cover');
    routeWatchdog.current = window.setTimeout(() => {
      if (pendingRoutePath.current) setTransitionPhase('uncover');
    }, 8000);
    const closeDuration = mobile ? 430 : 500;
    const coverTimer = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      const documentWithTransitions = document as Document & {
        startViewTransition?: (callback: () => void) => { updateCallbackDone: Promise<void> };
      };
      if (documentWithTransitions.startViewTransition) {
        try {
          const transition = documentWithTransitions.startViewTransition(() => setLocation(target));
          void transition.updateCallbackDone.catch(() => setLocation(target));
        } catch {
          setLocation(target);
        }
      } else {
        setLocation(target);
      }
    }, closeDuration);
    transitionTimers.current.push(coverTimer);
  }, [mobile, reducedMotion, setLocation]);

  useEffect(() => {
    const resolveLink = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return null;
      return target.closest<HTMLAnchorElement>('a[href]');
    };

    const prefetchLink = (event: Event) => {
      const anchor = resolveLink(event);
      if (!anchor) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin === window.location.origin) void prefetchPageForPath(url.pathname);
    };

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return;
      const anchor = resolveLink(event);
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
      const targetPath = url.pathname.replace(/\/$/, '') || '/';
      if (targetPath === currentPath && url.search === window.location.search) return;
      event.preventDefault();
      void prefetchPageForPath(url.pathname);
      beginNavigation(`${url.pathname}${url.search}${url.hash}`);
    };

    document.addEventListener('pointerover', prefetchLink, { capture: true, passive: true });
    document.addEventListener('touchstart', prefetchLink, { capture: true, passive: true });
    document.addEventListener('click', handleClick, true);
    return () => {
      document.removeEventListener('pointerover', prefetchLink, true);
      document.removeEventListener('touchstart', prefetchLink, true);
      document.removeEventListener('click', handleClick, true);
    };
  }, [beginNavigation]);

  const curtainPhase = introPhase !== 'hidden'
    ? introPhase
    : transitionPhase !== 'hidden'
      ? transitionPhase
      : null;

  return (
    <div
      className={[
        'site-shell',
        introPhase !== 'hidden' ? 'site-intro-running' : '',
        transitionPhase !== 'hidden' ? 'is-route-transitioning' : '',
      ].filter(Boolean).join(' ')}
      id="top"
    >
      <Header />
      <ErrorBoundary resetKey={location}>
        <motion.main
          key={location}
          className={`page-motion ${introZoom ? 'intro-zoom' : ''}`}
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reducedMotion ? { duration: 0.15 } : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <Suspense fallback={<div className="route-loading" aria-busy="true" />}>
            <Router
              onReady={markRouteReady}
              introComplete={introPhase === 'hidden'}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        </motion.main>
      </ErrorBoundary>
      <Footer />
      {curtainPhase && <TileCurtain phase={curtainPhase} mobile={mobile} />}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Layout />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

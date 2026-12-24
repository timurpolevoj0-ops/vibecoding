import { useCallback, useEffect, useState } from 'react';

export interface ParsedRoute {
  name: string;
  param?: string;
}

function parseHash(): ParsedRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { name: 'home' };
  const [name, param] = raw.split('/').filter(Boolean);
  return param ? { name, param: decodeURIComponent(param) } : { name };
}

export function useRoute(): [ParsedRoute, (href: string) => void] {
  const [route, setRoute] = useState<ParsedRoute>(parseHash);

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const navigate = useCallback((href: string) => {
    const next = href.startsWith('#') ? href : `#/${href.replace(/^#?\/?/, '')}`;
    if (window.location.hash === next) {
      setRoute(parseHash());
      return;
    }
    window.location.hash = next;
  }, []);

  return [route, navigate];
}

export function buildHref(name: string, param?: string): string {
  return param ? `#/${name}/${encodeURIComponent(param)}` : `#/${name}`;
}

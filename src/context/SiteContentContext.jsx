import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_SITE_CONTENT,
  mergeSiteContent
} from '../../src-portal/utils/siteContentDefaults';

const LOCAL_PORTAL_STORAGE_KEY = 'nutifood_growplus_portal_demo_v2';

const SiteContentContext = createContext(DEFAULT_SITE_CONTENT);

function readLocalSiteContent() {
  try {
    const raw = window.localStorage.getItem(LOCAL_PORTAL_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.siteContent || null;
  } catch {
    return null;
  }
}

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(() =>
    mergeSiteContent(typeof window !== 'undefined' ? readLocalSiteContent() : null)
  );

  useEffect(() => {
    let cancelled = false;

    const loadSiteContent = async () => {
      try {
        const resp = await fetch('/api/portal', { cache: 'no-store' });
        const ct = resp.headers.get('content-type') || '';
        if (!resp.ok || !ct.includes('application/json')) {
          throw new Error('Cloud API unavailable');
        }
        const data = await resp.json();
        if (!cancelled && data && data.ok && data.siteContent) {
          setContent(mergeSiteContent(data.siteContent));
          return;
        }
      } catch {
        // Fallback to localStorage snapshot (offline/dev demo)
      }

      if (!cancelled) {
        const localOverrides = readLocalSiteContent();
        if (localOverrides) {
          setContent(mergeSiteContent(localOverrides));
        }
      }
    };

    void loadSiteContent();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <SiteContentContext.Provider value={content}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}

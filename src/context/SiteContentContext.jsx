import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_SITE_CONTENT,
  mergeSiteContent
} from '../../src-portal/utils/siteContentDefaults';

const LOCAL_PORTAL_STORAGE_KEY = 'nutifood_growplus_portal_demo_v4';
const PORTAL_SYNC_CHANNEL = 'nutifood_growplus_portal_sync_v1';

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

    const applyLocal = () => {
      if (cancelled) return;
      const localOverrides = readLocalSiteContent();
      setContent(mergeSiteContent(localOverrides));
    };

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
        // Fallback to localStorage snapshot (offline/dev/suspended cloud)
      }
      applyLocal();
    };

    void loadSiteContent();

    const handleStorage = (event) => {
      if (!event.key || event.key === LOCAL_PORTAL_STORAGE_KEY) {
        applyLocal();
      }
    };
    window.addEventListener('storage', handleStorage);

    let channel = null;
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      channel = new BroadcastChannel(PORTAL_SYNC_CHANNEL);
      channel.onmessage = () => applyLocal();
    }

    return () => {
      cancelled = true;
      window.removeEventListener('storage', handleStorage);
      channel?.close();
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

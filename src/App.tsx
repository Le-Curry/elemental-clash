/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef } from 'react';

type FullscreenDoc = Document & {
  webkitFullscreenEnabled?: boolean;
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

type FullscreenEl = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

type FullscreenAction = 'toggle' | 'enter' | 'exit' | 'sync';

interface FullscreenRequestMessage {
  type: 'ec:fullscreen';
  action?: FullscreenAction;
  lockLandscape?: boolean;
}

function isFullscreenSupported(): boolean {
  const doc = document as FullscreenDoc;
  const root = document.documentElement as FullscreenEl;
  const enabled = Boolean(doc.fullscreenEnabled ?? doc.webkitFullscreenEnabled);
  const canReq = typeof root.requestFullscreen === 'function' || typeof root.webkitRequestFullscreen === 'function';
  return enabled && canReq;
}

function isFullscreenActive(): boolean {
  const doc = document as FullscreenDoc;
  return Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
}

function tryLockLandscape(): void {
  try {
    const orient = screen.orientation as (ScreenOrientation & { lock?: (orientation: string) => Promise<void> }) | undefined;
    const p = orient?.lock?.('landscape');
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch {
    // Orientation lock is unsupported on desktop and iOS browsers.
  }
}

export default function App() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const postState = useCallback((extra?: { unsupported?: boolean; blocked?: boolean }) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage(
        {
          type: 'ec:fullscreen-state',
          active: isFullscreenActive(),
          supported: isFullscreenSupported(),
          ...extra,
        },
        window.location.origin,
      );
    } catch {
      // Ignore cross-frame post errors during teardown.
    }
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      postState();
    };

    const handleMessage = (event: MessageEvent<unknown>) => {
      if (event.origin !== window.location.origin) return;
      const frameWin = iframeRef.current?.contentWindow;
      if (frameWin && event.source !== frameWin) return;

      const data = event.data as Partial<FullscreenRequestMessage> | null;
      if (!data || typeof data !== 'object' || data.type !== 'ec:fullscreen') return;

      const action: FullscreenAction = data.action ?? 'sync';
      if (action === 'sync') {
        postState();
        return;
      }

      const supported = isFullscreenSupported();
      const active = isFullscreenActive();
      const wantEnter = action === 'enter' || (action === 'toggle' && !active);

      if (wantEnter) {
        if (!supported) {
          postState({ unsupported: true });
          return;
        }
        try {
          const root = document.documentElement as FullscreenEl;
          const res = typeof root.requestFullscreen === 'function'
            ? root.requestFullscreen()
            : root.webkitRequestFullscreen?.();
          if (res && typeof (res as Promise<void>).then === 'function') {
            (res as Promise<void>)
              .then(() => {
                if (data.lockLandscape) tryLockLandscape();
                postState();
              })
              .catch(() => {
                postState({ blocked: true });
              });
          } else {
            if (data.lockLandscape) tryLockLandscape();
            postState();
          }
        } catch {
          postState({ blocked: true });
        }
        return;
      }

      if (active) {
        try {
          const doc = document as FullscreenDoc;
          const res = typeof doc.exitFullscreen === 'function'
            ? doc.exitFullscreen()
            : doc.webkitExitFullscreen?.();
          if (res && typeof (res as Promise<void>).then === 'function') {
            (res as Promise<void>)
              .then(() => postState())
              .catch(() => postState());
          } else {
            postState();
          }
        } catch {
          postState();
        }
      } else {
        postState();
      }
    };

    document.addEventListener('fullscreenchange', handleFsChange);
    document.addEventListener('webkitfullscreenchange', handleFsChange);
    window.addEventListener('message', handleMessage);

    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      document.removeEventListener('webkitfullscreenchange', handleFsChange);
      window.removeEventListener('message', handleMessage);
    };
  }, [postState]);

  return (
    <iframe
      ref={iframeRef}
      src="/assets/aistudio/elemental_clash_8f8b9980.html"
      title="Elemental Clash"
      className="game-frame"
      allow="fullscreen; autoplay"
      allowFullScreen
      onLoad={() => postState()}
    />
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {PencilLine} from 'lucide-react';
import {
  DEFAULT_WEDDING_CONFIG,
  STORAGE_KEY,
  type WeddingConfig,
} from './types/wedding';
import {TempleDoorGate} from './components/TempleDoorGate';
import {HeroScene} from './components/HeroScene';
import {InviteArchScene} from './components/InviteArchScene';
import {CelebrationsSection} from './components/CelebrationsSection';
import {CoupleArchSection} from './components/CoupleArchSection';
import {VenuesSection} from './components/VenuesSection';
import {CountdownSection} from './components/CountdownSection';
import {MomentsAlbum} from './components/MomentsAlbum';
import {PhotoViewerModal} from './components/PhotoViewerModal';
import {CustomizeDrawer} from './components/CustomizeDrawer';
import {LotusDivider} from './components/OrnamentalSvg';

function loadInitialConfig(): WeddingConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_WEDDING_CONFIG;
    const parsed = JSON.parse(raw) as Partial<WeddingConfig>;
    if (!parsed.groomName || !parsed.brideName || !Array.isArray(parsed.events)) {
      return DEFAULT_WEDDING_CONFIG;
    }
    return {...DEFAULT_WEDDING_CONFIG, ...parsed};
  } catch {
    return DEFAULT_WEDDING_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<WeddingConfig>(loadInitialConfig);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState<{url: string; caption: string} | null>(
    null,
  );

  // Persist user customizations in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [config]);

  // Lock background scrolling while temple doors are closed
  useEffect(() => {
    if (!doorsOpen) {
      document.body.style.overflow = 'hidden';
    } else if (!activePhoto && !editorOpen) {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [doorsOpen, activePhoto, editorOpen]);

  const handleOpenDoors = () => {
    setDoorsOpen(true);
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  const handleReplayDoors = () => {
    window.scrollTo({top: 0, behavior: 'auto'});
    setDoorsOpen(false);
  };

  return (
    <div className="relative min-h-[100svh] w-full flex justify-center">
      {/* Subtle floating customize trigger (visible after opening doors) */}
      {doorsOpen && (
        <button
          type="button"
          onClick={() => setEditorOpen(true)}
          className="fixed bottom-4 right-4 z-40 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#f0c865]/60 bg-[#3d0710]/92 px-4 py-2 font-display text-[11px] tracking-[0.14em] uppercase text-[#f0c865] shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer whitespace-nowrap"
          aria-label="Customize wedding invitation details"
        >
          <PencilLine className="h-3.5 w-3.5" aria-hidden="true" />
          Edit Details
        </button>
      )}

      {/* Temple double-door cover gate */}
      <TempleDoorGate
        config={config}
        isOpen={doorsOpen}
        onOpen={handleOpenDoors}
      />

      {/* Centered portrait royal invitation scroll column */}
      <main className="relative w-full max-w-[460px] bg-[#fff4de] shadow-[0_0_90px_rgba(0,0,0,0.55)] overflow-x-clip">
        <HeroScene config={config} revealed={doorsOpen} />

        <InviteArchScene config={config} />

        <CelebrationsSection
          config={config}
          onSelectPhoto={(url, caption) => setActivePhoto({url, caption})}
        />

        <CoupleArchSection
          config={config}
          onSelectPhoto={(url, caption) => setActivePhoto({url, caption})}
        />

        <VenuesSection config={config} />

        <CountdownSection config={config} />

        <MomentsAlbum
          config={config}
          onSelectPhoto={(url, caption) => setActivePhoto({url, caption})}
        />

        {/* Footer */}
        <footer className="maroon-silk px-6 pt-14 pb-20 text-center text-[#fff4de]">
          <LotusDivider color="#f0c865" />
          <p className="font-script mt-4 text-[50px] leading-none text-[#f0c865]">
            {config.footerTitle}
          </p>
          <p className="mt-3 font-display text-[14px] tracking-[0.12em] uppercase text-[#f1dfbd]">
            {config.footerSignOff}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleReplayDoors}
              className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#f0c865]/45 px-5 py-2 font-display text-[11px] tracking-[0.14em] uppercase text-[#f0c865] transition-colors hover:bg-[#f0c865]/12 cursor-pointer whitespace-nowrap shrink-0"
            >
              Open invitation again
            </button>
          </div>
        </footer>
      </main>

      {/* Full-screen photo lightbox viewer */}
      <PhotoViewerModal
        imageUrl={activePhoto?.url || null}
        caption={activePhoto?.caption || ''}
        onClose={() => setActivePhoto(null)}
      />

      {/* Live customization drawer */}
      <CustomizeDrawer
        isOpen={editorOpen}
        config={config}
        onChange={setConfig}
        onClose={() => setEditorOpen(false)}
      />
    </div>
  );
}

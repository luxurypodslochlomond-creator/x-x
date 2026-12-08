import React from 'react';
import { SiteLanguageProvider } from '@/components/shared/SiteLanguage';
import SiteTranslator from '@/components/shared/SiteTranslator';

// ── ONE TONGUE FOR A PRODUCT THAT WEARS ITS OWN SHELL ─────────────────────────
// PetSounds51, CB51 and the record do not sit inside the platform's layout, so the language
// provider that lives there never reached them: the tongue picked on the front door was not
// picked here, and there was no way to pick it. This is the same provider and the same
// translator, wrapped around one product's routes — the choice is shared through the same
// storage key, so it is never made twice, and it costs the reader nothing.
export default function TongueShell({ children }) {
  return (
    <SiteLanguageProvider>
      <SiteTranslator />
      {children}
    </SiteLanguageProvider>
  );
}
export const MY_OUTRO_TEMPLATE_STORAGE_KEY =
  'motionforge_my_outro_template_v1';
export const OUTRO_TEMPLATE_UPDATED_EVENT =
  'motionforge-outro-template-updated';

export interface OutroTemplateConfig {
  handle: string;
  eyebrow: string;
  headline: string;
  saveTitle: string;
  saveSubtitle: string;
  tagStrip: string;
  voScript: string;
  applyToVideo1: boolean;
}

export const DEFAULT_OUTRO_TEMPLATE: OutroTemplateConfig = {
  handle: '@waveno.ai',
  eyebrow: 'TEMPLATE & LINK SIAP PAKAI',
  headline: 'ADA DI CAPTION!',
  saveTitle: 'SAVE VIDEO INI',
  saveSubtitle: 'Biar gampang dicek & dipakai lagi',
  tagStrip: 'Save · Cek Caption · Follow @waveno.ai',
  voScript:
    'Link dan template-nya sudah saya taruh di caption. Save video ini biar gampang dipakai lagi, dan follow Waveno.ai!',
  applyToVideo1: false,
};

export function loadOutroTemplate(): OutroTemplateConfig {
  if (typeof window === 'undefined') return DEFAULT_OUTRO_TEMPLATE;
  try {
    const raw = window.localStorage.getItem(MY_OUTRO_TEMPLATE_STORAGE_KEY);
    if (!raw) return DEFAULT_OUTRO_TEMPLATE;
    const parsed = JSON.parse(raw) as Partial<OutroTemplateConfig>;
    return {
      ...DEFAULT_OUTRO_TEMPLATE,
      ...parsed,
    };
  } catch {
    return DEFAULT_OUTRO_TEMPLATE;
  }
}

export function saveOutroTemplate(config: OutroTemplateConfig): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      MY_OUTRO_TEMPLATE_STORAGE_KEY,
      JSON.stringify(config)
    );
    window.dispatchEvent(
      new CustomEvent<OutroTemplateConfig>(OUTRO_TEMPLATE_UPDATED_EVENT, {
        detail: config,
      })
    );
  } catch {
    // Abaikan jika penyimpanan lokal penuh
  }
}

export function resetOutroTemplate(): OutroTemplateConfig {
  saveOutroTemplate(DEFAULT_OUTRO_TEMPLATE);
  return DEFAULT_OUTRO_TEMPLATE;
}

import React from 'react';
import { useI18n } from '../i18n/translations';

/** Upstream engine repository. Kept as the attribution link required by AGPL-3.0. */
export const GITHUB_REPO_URL = 'https://github.com/Misakago/langcore-live2d-studio';
/** Games hub, relative to games/live2d-studio/. */
export const HUB_URL = '../../';

export const GitHubLogoIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

interface BrandLinkWithGuideProps {
  suffix?: string;
}

export const BrandLinkWithGuide: React.FC<BrandLinkWithGuideProps> = ({ suffix }) => {
  const { t } = useI18n();
  return (
    <div className="relative flex items-center gap-1.5 min-w-0">
      <a
        href={HUB_URL}
        className="md3-interactive shrink-0 text-[11px] font-semibold px-2 py-1 rounded-full"
        style={{
          color: 'var(--md-sys-color-on-primary-container)',
          background: 'var(--md-sys-color-primary-container)',
        }}
      >
        {t.backToHub}
      </a>
      {suffix && (
        <h1 className="text-[14px] font-semibold tracking-[-0.015em] truncate">{suffix}</h1>
      )}
    </div>
  );
};

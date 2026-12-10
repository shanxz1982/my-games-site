import React from 'react';
import type { PartAdjust } from '../engine/partReplacements';
import { useI18n } from '../i18n/translations';

interface PartReplaceControlsProps {
  partId: string;
  adjust?: PartAdjust;
  onReplaceFile: (partId: string, file: File) => void;
  onReset: (partId: string) => void;
  onAdjust: (partId: string, patch: Partial<Pick<PartAdjust, 'nudgeX' | 'nudgeY' | 'scale'>>) => void;
}

export const PartReplaceControls: React.FC<PartReplaceControlsProps> = ({
  partId,
  adjust,
  onReplaceFile,
  onReset,
  onAdjust,
}) => {
  const { t } = useI18n();
  const nudgeX = adjust?.nudgeX ?? 0;
  const nudgeY = adjust?.nudgeY ?? 0;
  const scale = adjust?.scale ?? 1;
  const replaced = !!adjust?.replaced;
  const dirty = replaced || nudgeX !== 0 || nudgeY !== 0 || Math.abs(scale - 1) > 0.001;

  return (
    <div className="flex flex-col gap-1 pt-0.5">
      <div className="flex items-center gap-1 flex-wrap">
        <label
          className="md3-interactive inline-flex items-center h-6 px-2 rounded-full text-[10.5px] font-medium cursor-pointer"
          style={{
            background: 'var(--md-sys-color-primary-container)',
            color: 'var(--md-sys-color-on-primary-container)',
          }}
        >
          {t.replacePart}
          <input
            type="file"
            accept="image/png,image/webp,image/jpeg,.png,.webp,.jpg,.jpeg"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = '';
              if (file) onReplaceFile(partId, file);
            }}
          />
        </label>
        <button
          type="button"
          disabled={!dirty}
          onClick={() => onReset(partId)}
          className="md3-interactive inline-flex items-center h-6 px-2 rounded-full text-[10.5px] font-medium cursor-pointer disabled:opacity-40 disabled:cursor-default"
          style={{
            background: 'var(--md-sys-color-surface-container-high)',
            color: 'var(--md-sys-color-on-surface)',
          }}
        >
          {t.resetPart}
        </button>
        {replaced && (
          <span className="text-[10px]" style={{ color: 'var(--md-sys-color-primary)' }}>
            {t.partReplaced}
          </span>
        )}
      </div>
      <label className="flex items-center gap-1.5 text-[10px]" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>
        <span className="w-7 shrink-0">{t.nudgeX}</span>
        <input
          type="range"
          className="studio-slider"
          min={-48}
          max={48}
          step={1}
          value={nudgeX}
          aria-label={t.nudgeX}
          onChange={(e) => onAdjust(partId, { nudgeX: Number(e.target.value) })}
        />
      </label>
      <label className="flex items-center gap-1.5 text-[10px]" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>
        <span className="w-7 shrink-0">{t.nudgeY}</span>
        <input
          type="range"
          className="studio-slider"
          min={-48}
          max={48}
          step={1}
          value={nudgeY}
          aria-label={t.nudgeY}
          onChange={(e) => onAdjust(partId, { nudgeY: Number(e.target.value) })}
        />
      </label>
      <label className="flex items-center gap-1.5 text-[10px]" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>
        <span className="w-7 shrink-0">{t.partScale}</span>
        <input
          type="range"
          className="studio-slider"
          min={0.6}
          max={1.6}
          step={0.02}
          value={scale}
          aria-label={t.partScale}
          onChange={(e) => onAdjust(partId, { scale: Number(e.target.value) })}
        />
      </label>
    </div>
  );
};

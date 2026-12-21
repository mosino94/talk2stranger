import React, { useState } from 'react';
import { Check, ChevronRight, Download, ShieldCheck, X } from 'lucide-react';
import type { UserPreferences } from '../types/app';
import { INTEREST_OPTIONS, LANGUAGE_OPTIONS } from '../data/mockData';
import { ReportBubbleFilledIcon } from './NativeIcons';

const REPORT_REASONS = [
  'Harassment or abusive language',
  'Inappropriate audio or messages',
  'Spam, scam, or suspicious links',
  'Underage user (under 18)',
  'Automated bot or recording',
];

export const ReportModal: React.FC<{
  partnerName: string;
  onClose: () => void;
  onSubmit: (reason: string) => void;
}> = ({ partnerName, onClose, onSubmit }) => {
  const [selected, setSelected] = useState(REPORT_REASONS[0]);

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="popup-sheet-card" onClick={(e) => e.stopPropagation()}>
        <div className="popup-card-head">
          <span className="popup-head-title popup-head-title--danger">
            <ReportBubbleFilledIcon size={20} />
            <span>Report {partnerName}</span>
          </span>
          <button type="button" className="popup-close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <p className="popup-card-sub">
          They will be disconnected immediately and blocked from matching with you again.
        </p>

        <div className="popup-divider-list">
          {REPORT_REASONS.map((reason) => {
            const active = selected === reason;
            return (
              <button
                key={reason}
                type="button"
                className={`popup-radio-row ${active ? 'is-selected' : ''}`}
                onClick={() => setSelected(reason)}
              >
                <span>{reason}</span>
                <span className={`popup-radio-circle ${active ? 'is-selected' : ''}`}>
                  {active && <Check size={12} strokeWidth={2.6} />}
                </span>
              </button>
            );
          })}
        </div>

        <div className="popup-card-actions">
          <button type="button" className="btn-outline-pill" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn-danger-pill"
            onClick={() => onSubmit(selected)}
          >
            Report &amp; Skip
          </button>
        </div>
      </div>
    </div>
  );
};

export const RulesModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div className="modal-overlay" role="dialog" aria-modal="true" onClick={onClose}>
    <div className="popup-sheet-card" onClick={(e) => e.stopPropagation()}>
      <div className="popup-card-head">
        <span className="popup-head-title">
          <ShieldCheck size={20} color="var(--brand-green)" />
          <span>Rules &amp; Safety</span>
        </span>
        <button type="button" className="popup-close-btn" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>
      </div>

      <div className="popup-divider-list">
        <div className="popup-info-row">
          <strong>18+ Only</strong>
          <span>You must be 18 or older to join voice calls or text chats.</span>
        </div>
        <div className="popup-info-row">
          <strong>Respectful Conversations</strong>
          <span>Harassment, hate speech, or explicit behavior triggers instant auto-ban.</span>
        </div>
        <div className="popup-info-row">
          <strong>Private &amp; Ephemeral</strong>
          <span>Voice calls are encrypted and text chats vanish when you disconnect.</span>
        </div>
      </div>

      <div className="popup-card-actions popup-card-actions--single">
        <button type="button" className="btn-green-pill" onClick={onClose}>
          I Understand
        </button>
      </div>
    </div>
  </div>
);

export const InstallModal: React.FC<{
  platform: string;
  isInstalled: boolean;
  canPromptNative: boolean;
  onTriggerNative: () => Promise<'accepted' | 'dismissed' | 'unavailable'>;
  onClose: () => void;
}> = ({ platform, isInstalled, canPromptNative, onTriggerNative, onClose }) => {
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const isIos = platform === 'ios-safari' || platform === 'ios-other';
  const isAndroid = platform === 'android-chrome';
  const isMacSafari = platform === 'desktop-safari';

  const steps = isIos
    ? [
        'Open Talk2Stranger in Safari',
        'Tap the Share icon at the bottom bar',
        'Tap "Add to Home Screen" → Add',
      ]
    : isAndroid
      ? [
          'Tap the ⋮ Menu in Chrome (top right)',
          'Tap "Install app" or "Add to Home screen"',
          'Confirm Install to add it with your phone apps',
        ]
      : isMacSafari
        ? [
            'Click File in the top Safari menu bar',
            'Select "Add to Dock..."',
            'Click Add to launch as a standalone Mac app',
          ]
        : [
            'Click the Install icon (⊕) in your browser address bar',
            'Or open browser menu (⋮) → Save & Share → Install Talk2Stranger',
            'Opens in its own clean app window from your Desktop or Taskbar',
          ];

  const handleInstallClick = async () => {
    const res = await onTriggerNative();
    if (res === 'accepted') {
      setStatusNote('Installing Talk2Stranger to your device...');
    } else if (res === 'dismissed') {
      setStatusNote('You can install anytime from the top bar.');
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="popup-sheet-card" id="install-app-modal" onClick={(e) => e.stopPropagation()}>
        <div className="popup-card-head">
          <span className="popup-head-title">
            <Download size={19} color="var(--brand-green)" />
            <span>Install Talk2Stranger</span>
          </span>
          <button type="button" className="popup-close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <p className="popup-card-sub">
          {isInstalled
            ? 'Talk2Stranger is already installed on your device.'
            : isIos || isAndroid
              ? 'Add Talk2Stranger to your Home Screen for a full-screen native phone app experience.'
              : 'Install Talk2Stranger to your Desktop or Dock so it runs in its own native app window.'}
        </p>

        {!isInstalled && (
          <div className="popup-divider-list">
            {steps.map((step, i) => (
              <div key={step} className="popup-step-row">
                <span className="popup-step-num">{i + 1}</span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        )}

        {statusNote && (
          <p style={{ fontSize: 12.5, color: 'var(--brand-green)', fontWeight: 600, padding: '0 20px 10px' }}>
            {statusNote}
          </p>
        )}

        <div className={`popup-card-actions ${canPromptNative && !isInstalled ? '' : 'popup-card-actions--single'}`}>
          {canPromptNative && !isInstalled && (
            <button
              type="button"
              id="btn-native-install-trigger"
              className="btn-green-pill"
              onClick={handleInstallClick}
            >
              Install Now
            </button>
          )}
          <button
            type="button"
            className={canPromptNative && !isInstalled ? 'btn-outline-pill' : 'btn-green-pill'}
            onClick={onClose}
          >
            {isInstalled ? 'Close' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
};

export const PreferencesModal: React.FC<{
  prefs: UserPreferences;
  onUpdate: (patch: Partial<UserPreferences>) => void;
  onClose: () => void;
}> = ({ prefs, onUpdate, onClose }) => {
  const toggleInterest = (tag: string) => {
    const exists = prefs.interests.includes(tag);
    const next = exists
      ? prefs.interests.filter((t) => t !== tag)
      : [...prefs.interests, tag].slice(0, 5);
    onUpdate({ interests: next });
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="popup-sheet-card" onClick={(e) => e.stopPropagation()}>
        <div className="popup-card-head">
          <span className="popup-head-title">
            <span>Matching Preferences</span>
          </span>
          <button type="button" className="popup-close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '4px 20px 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="popup-select-row">
            <span>Language</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <select
                value={prefs.language}
                onChange={(e) => onUpdate({ language: e.target.value })}
                className="popup-inline-select"
              >
                {LANGUAGE_OPTIONS.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
              <ChevronRight size={15} opacity={0.5} />
            </span>
          </div>

          <div>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 10 }}>
              Interests (up to 5)
            </div>
            <div className="interest-tags-wrap">
              {INTEREST_OPTIONS.map((tag) => {
                const active = prefs.interests.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    className={`interest-chip ${active ? 'is-selected' : ''}`}
                    onClick={() => toggleInterest(tag)}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="popup-card-actions popup-card-actions--single">
          <button type="button" className="btn-green-pill" onClick={onClose}>
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
};

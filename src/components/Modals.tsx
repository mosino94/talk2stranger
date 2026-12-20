import React, { useState } from 'react';
import { Check, ShieldCheck, Smartphone, X } from 'lucide-react';
import type { UserPreferences } from '../types/app';
import { INTEREST_OPTIONS, LANGUAGE_OPTIONS } from '../data/mockData';

const REPORT_REASONS = [
  'Harassment or abusive language',
  'Inappropriate or explicit audio/text',
  'Spam, scam, or phishing links',
  'Underage user (under 18)',
  'Bot or automated recording',
];

export const ReportModal: React.FC<{
  partnerName: string;
  onClose: () => void;
  onSubmit: (reason: string) => void;
}> = ({ partnerName, onClose, onSubmit }) => {
  const [selected, setSelected] = useState(REPORT_REASONS[0]);

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Report {partnerName}</h3>
          <button type="button" className="icon-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
          This user will be disconnected immediately, blocked from matching with you
          again, and reviewed by our automated Trust &amp; Safety system.
        </p>

        <div className="report-reasons">
          {REPORT_REASONS.map((reason) => (
            <button
              key={reason}
              type="button"
              className={`reason-btn ${selected === reason ? 'is-selected' : ''}`}
              onClick={() => setSelected(reason)}
            >
              {reason}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn-danger-pill"
          onClick={() => onSubmit(selected)}
        >
          Submit Report &amp; Skip
        </button>
      </div>
    </div>
  );
};

export const RulesModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div className="modal-overlay" role="dialog" aria-modal="true" onClick={onClose}>
    <div className="modal-card" onClick={(e) => e.stopPropagation()}>
      <div className="modal-header">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <ShieldCheck size={20} color="var(--brand-green)" />
          <h3 className="modal-title">Rules &amp; Safety</h3>
        </span>
        <button type="button" className="icon-btn" onClick={onClose}>
          <X size={18} />
        </button>
      </div>
      <ul
        style={{
          paddingLeft: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          fontSize: 14,
          color: 'var(--text-secondary)',
          lineHeight: 1.5,
          marginBottom: 18,
        }}
      >
        <li>You must be 18+ to use Talk2Stranger.</li>
        <li>Be respectful—harassment, hate speech, or explicit content triggers instant auto-ban.</li>
        <li>Voice calls are DTLS-SRTP encrypted and chats are ephemeral (zero history stored).</li>
        <li>Never share financial details, passwords, or private home addresses.</li>
      </ul>
      <button type="button" className="btn-green-pill" style={{ width: '100%' }} onClick={onClose}>
        Got It
      </button>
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

  const platformLabel = isIos
    ? 'iPhone / iPad (iOS)'
    : isAndroid
      ? 'Android Phone'
      : isMacSafari
        ? 'macOS Safari'
        : 'Desktop (Windows / Mac / Linux)';

  const handleInstallClick = async () => {
    const res = await onTriggerNative();
    if (res === 'accepted') {
      setStatusNote('Talk2Stranger is being added as a standalone app!');
    } else if (res === 'dismissed') {
      setStatusNote('Install dismissed — you can install anytime from here.');
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card" id="install-app-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Smartphone size={20} color="var(--brand-green)" />
            <h3 className="modal-title">Install Talk2Stranger</h3>
          </span>
          <button type="button" className="icon-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '4px 10px',
            borderRadius: 999,
            background: 'var(--brand-green-soft)',
            color: 'var(--brand-green)',
            fontSize: 12,
            fontWeight: 700,
            marginBottom: 12,
          }}
        >
          Detected: {platformLabel}
        </div>

        {isInstalled ? (
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 16 }}>
            Talk2Stranger is already installed on your device as a standalone app.
          </p>
        ) : (
          <>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 14 }}>
              Add Talk2Stranger to your {isIos || isAndroid ? 'Home Screen' : 'Desktop / Dock'} so it
              opens in its own clean app window just like a native phone or desktop app.
            </p>

            {canPromptNative && (
              <button
                type="button"
                id="btn-native-install-trigger"
                className="btn-green-pill"
                style={{ width: '100%', padding: '12px 16px', marginBottom: 14 }}
                onClick={handleInstallClick}
              >
                Install App Now
              </button>
            )}

            <div
              style={{
                padding: 14,
                borderRadius: 16,
                background: 'var(--bg-surface-muted)',
                fontSize: 13.5,
                color: 'var(--text-primary)',
                display: 'flex',
                flexDirection: 'column',
                gap: 9,
                marginBottom: 16,
                lineHeight: 1.48,
              }}
            >
              {isIos ? (
                <>
                  <div><strong>1.</strong> Open this page in <strong>Safari</strong></div>
                  <div><strong>2.</strong> Tap the <strong>Share (↑)</strong> icon at the bottom bar</div>
                  <div><strong>3.</strong> Scroll down &amp; tap <strong>&ldquo;Add to Home Screen&rdquo;</strong> → <strong>Add</strong></div>
                </>
              ) : isAndroid ? (
                <>
                  <div><strong>1.</strong> Tap the <strong>⋮ Menu</strong> button in Chrome (top right)</div>
                  <div><strong>2.</strong> Tap <strong>&ldquo;Add to Home screen&rdquo;</strong> or <strong>&ldquo;Install app&rdquo;</strong></div>
                  <div><strong>3.</strong> Confirm <strong>Install</strong> — it appears with your apps like WhatsApp</div>
                </>
              ) : isMacSafari ? (
                <>
                  <div><strong>1.</strong> Click <strong>File</strong> in the top macOS Safari menu bar</div>
                  <div><strong>2.</strong> Choose <strong>&ldquo;Add to Dock...&rdquo;</strong></div>
                  <div><strong>3.</strong> Click <strong>Add</strong> to launch Talk2Stranger as a standalone Mac app</div>
                </>
              ) : (
                <>
                  <div><strong>1.</strong> In Chrome or Edge, click the <strong>Install icon (⊕)</strong> on the right side of the address bar</div>
                  <div><strong>2.</strong> Or open browser menu (<strong>⋮</strong>) → <strong>Save &amp; Share</strong> → <strong>Install Talk2Stranger</strong></div>
                  <div><strong>3.</strong> Launches in its own native desktop app window with taskbar/dock icon</div>
                </>
              )}
            </div>

            {statusNote && (
              <p style={{ fontSize: 12.5, color: 'var(--brand-green)', fontWeight: 600, marginBottom: 12 }}>
                {statusNote}
              </p>
            )}
          </>
        )}

        <button
          type="button"
          className={canPromptNative ? 'btn-outline-pill' : 'btn-green-pill'}
          style={{ width: '100%' }}
          onClick={onClose}
        >
          {isInstalled ? 'Close' : 'Got It'}
        </button>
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
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Matching Preferences</h3>
          <button type="button" className="icon-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label
            style={{
              display: 'block',
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--text-secondary)',
              marginBottom: 6,
            }}
          >
            Preferred Language
          </label>
          <select
            value={prefs.language}
            onChange={(e) => onUpdate({ language: e.target.value })}
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: 12,
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-input)',
              fontSize: 14,
            }}
          >
            {LANGUAGE_OPTIONS.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: 18 }}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--text-secondary)',
              marginBottom: 8,
            }}
          >
            Interest Tags (up to 5 for smart priority matching)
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
                  {active && (
                    <Check
                      size={12}
                      style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }}
                    />
                  )}
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        <button type="button" className="btn-green-pill" style={{ width: '100%' }} onClick={onClose}>
          Save Preferences
        </button>
      </div>
    </div>
  );
};

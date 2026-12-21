import React from 'react';
import {
  ArrowRight,
  ChevronRight,
  Download,
  Menu,
  Moon,
  Sun,
} from 'lucide-react';
import type { MatchMode, ThemeMode, UserPreferences } from '../types/app';
import { APP_IMAGES } from '../assets/images';
import { BrandLogo } from './BrandLogo';
import { ChatBubbleFilledIcon, PhoneFilledIcon } from './NativeIcons';

interface LandingPageProps {
  theme: ThemeMode;
  selectedMode: MatchMode;
  onSelectMode: (mode: MatchMode) => void;
  is18Plus: boolean;
  onToggle18Plus: (val: boolean) => void;
  agreedRules: boolean;
  onToggleRules: (val: boolean) => void;
  onlineCount: number;
  prefs: UserPreferences;
  onStartMatching: () => void;
  onOpenMenuDrawer: () => void;
  onOpenRulesPage: () => void;
  onOpenInstallModal: () => void;
  onOpenPrefsModal: () => void;
  onToggleTheme: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  theme,
  selectedMode,
  onSelectMode,
  is18Plus,
  onToggle18Plus,
  agreedRules,
  onToggleRules,
  onlineCount,
  onStartMatching,
  onOpenMenuDrawer,
  onOpenRulesPage,
  onOpenInstallModal,
  onToggleTheme,
}) => {
  const canStart = is18Plus && agreedRules;
  const isDark = theme === 'dark';

  return (
    <div
      className={`landing-editorial ${isDark ? 'landing-editorial--dark' : 'landing-editorial--light'}`}
      id="landing-page"
    >
      {/* Full-Bleed Editorial Day / Night Boardwalk Photography */}
      <div className="landing-editorial-bg" aria-hidden="true">
        {isDark ? (
          <img
            src={APP_IMAGES.heroDark}
            alt=""
            className="landing-editorial-img landing-editorial-img--dark"
          />
        ) : (
          <>
            <img
              src={APP_IMAGES.heroPc}
              alt=""
              className="landing-editorial-img landing-editorial-img--pc"
            />
            <img
              src={APP_IMAGES.heroMobile}
              alt=""
              className="landing-editorial-img landing-editorial-img--mobile"
            />
          </>
        )}
        <div className="landing-editorial-scrim" />
        {isDark && <div className="landing-night-emerald-aura" />}
      </div>

      {/* Top Glass Header — Exact pasted.png Logo & Online Pills + Day/Night Switch */}
      <header className="landing-v2-nav landing-editorial-nav">
        <div className="landing-v2-left-cluster">
          <div className="landing-brand-pill-v2">
            <BrandLogo />
          </div>

          <div className="online-pill-v2" aria-live="polite">
            <span className="online-halo-dot" aria-hidden="true">
              <span className="online-halo-core" />
            </span>
            <strong>{onlineCount}</strong>
            <span className="online-pill-word">online</span>
          </div>
        </div>

        <div className="landing-v2-actions">
          <button
            type="button"
            id="btn-landing-theme-toggle"
            className="landing-v2-icon-btn landing-editorial-theme-btn"
            aria-label={isDark ? 'Switch to Day Mode' : 'Switch to Night Mode'}
            title={isDark ? 'Switch to Day Mode' : 'Switch to Night Mode'}
            onClick={onToggleTheme}
          >
            {isDark ? <Sun size={16} strokeWidth={1.9} /> : <Moon size={16} strokeWidth={1.9} />}
          </button>

          <button
            type="button"
            className="install-pill-v2"
            id="btn-install-app"
            aria-label="Install App"
            onClick={onOpenInstallModal}
          >
            <Download size={14} strokeWidth={2.1} />
            <span>Install App</span>
          </button>

          <button
            type="button"
            className="landing-v2-icon-btn menu-trigger-btn"
            id="btn-open-site-menu"
            aria-label="Open menu"
            onClick={onOpenMenuDrawer}
          >
            <Menu size={18} strokeWidth={2} />
          </button>
        </div>
      </header>

      {/* Beloved Single-Focus Full-Bleed Editorial Hero */}
      <main className="landing-editorial-main">
        <div className="landing-editorial-col">
          <section className="landing-editorial-copy">
            <h1 className="landing-light-h1">
              Meet a
              <br />
              Stranger
            </h1>

            <div className="landing-light-italic-wrap">
              <span className="landing-light-italic">Anytime.</span>
              <svg
                className="landing-light-underline"
                viewBox="0 0 220 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 12.5C68 5.8 148 3.2 216 5.5"
                  stroke={isDark ? '#4ADE80' : '#B55D3C'}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  opacity={isDark ? 0.9 : 0.85}
                />
              </svg>
            </div>

            <p className="landing-light-sub">
              Voice call or chat —
              <br />
              just one click away.
            </p>
          </section>

          <section className="landing-editorial-controls" aria-label="Start Matching">
            {/* Frosted Liquid-Glass Mode Pills */}
            <div className="mode-pills-editorial">
              <button
                type="button"
                id="btn-mode-voice"
                className={`mode-pill-editorial ${selectedMode === 'voice' ? 'is-active' : ''}`}
                onClick={() => onSelectMode('voice')}
              >
                <span className="mode-pill-editorial-left">
                  <PhoneFilledIcon size={19} className="mode-ed-icon" />
                  <span>Voice Call</span>
                </span>
                <ChevronRight size={15} strokeWidth={1.9} opacity={0.62} />
              </button>

              <button
                type="button"
                id="btn-mode-chat"
                className={`mode-pill-editorial ${selectedMode === 'chat' ? 'is-active' : ''}`}
                onClick={() => onSelectMode('chat')}
              >
                <span className="mode-pill-editorial-left">
                  <ChatBubbleFilledIcon size={20} className="mode-ed-icon" />
                  <span>Text Chat</span>
                </span>
                <ChevronRight size={15} strokeWidth={1.9} opacity={0.62} />
              </button>
            </div>

            {/* Clean Consent Checkboxes */}
            <div className="consent-row-editorial">
              <label className="consent-check">
                <input
                  type="checkbox"
                  id="chk-18-plus"
                  className="landing-custom-checkbox"
                  checked={is18Plus}
                  onChange={(e) => onToggle18Plus(e.target.checked)}
                />
                <span>I am 18+</span>
              </label>

              <label className="consent-check">
                <input
                  type="checkbox"
                  id="chk-rules"
                  className="landing-custom-checkbox"
                  checked={agreedRules}
                  onChange={(e) => onToggleRules(e.target.checked)}
                />
                <span>
                  I agree to{' '}
                  <button
                    type="button"
                    className="link-underline"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenRulesPage();
                    }}
                  >
                    Rules &amp; Safety
                  </button>
                </span>
              </label>
            </div>

            {/* Primary Find Stranger Pill (Night Mode = Glowing WhatsApp/iPhone Emerald Call Look!) */}
            <button
              type="button"
              id="btn-find-stranger"
              className={`find-cta-editorial ${isDark ? 'find-cta-editorial--glow' : ''}`}
              disabled={!canStart}
              onClick={onStartMatching}
            >
              <span>Find Stranger</span>
              <ArrowRight size={18} strokeWidth={2} />
            </button>

            {/* Clean Restored Active Members Row */}
            <div className="active-now-editorial">
              <div className="avatar-stack">
                <img src={APP_IMAGES.avatar2} alt="Active member" />
                <img src={APP_IMAGES.avatar1} alt="Active member" />
                <img src={APP_IMAGES.avatar4} alt="Active member" />
              </div>
              <span className="active-now-ed-text">
                <span className="online-halo-dot" aria-hidden="true">
                  <span className="online-halo-core" />
                </span>
                <strong>{onlineCount.toLocaleString()}+</strong> active now
              </span>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

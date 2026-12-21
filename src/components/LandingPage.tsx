import React from 'react';
import {
  ArrowRight,
  ChevronRight,
  Download,
  Menu,
  MessageSquare,
  Moon,
  Phone,
  Sun,
} from 'lucide-react';
import type { MatchMode, ThemeMode, UserPreferences } from '../types/app';
import { APP_IMAGES } from '../assets/images';
import { BrandLogo } from './BrandLogo';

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
      className={`landing-screen ${isDark ? 'is-dark' : 'is-light'}`}
      id="landing-page"
    >
      {/* Full-Bleed Reference Photography (exact pasted_10.png Light & Dark) */}
      <div className="landing-bg" aria-hidden="true">
        {isDark ? (
          <img src={APP_IMAGES.heroDark} alt="" className="landing-bg-img" />
        ) : (
          <>
            <img
              src={APP_IMAGES.heroPc}
              alt=""
              className="landing-bg-img landing-bg-img--pc"
            />
            <img
              src={APP_IMAGES.heroMobile}
              alt=""
              className="landing-bg-img landing-bg-img--mobile"
            />
          </>
        )}
        <div className="landing-scrim" />
      </div>

      {/* Top Navigation Bar (exact pasted_4.png + pasted_10.png) */}
      <header className="landing-nav">
        <div className="landing-nav-left">
          <div className="brand-pill">
            <BrandLogo />
          </div>

          <div className="online-pill" aria-live="polite">
            <span className="dot-online-halo" aria-hidden="true">
              <span className="dot-online" />
            </span>
            <strong>{onlineCount.toLocaleString()}</strong>
            <span className="online-pill-label">online</span>
          </div>
        </div>

        <div className="landing-nav-right">
          <button
            type="button"
            id="btn-landing-theme-toggle"
            className="landing-icon-btn"
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            onClick={onToggleTheme}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            className="landing-install-btn"
            id="btn-install-app"
            aria-label="Install App"
            onClick={onOpenInstallModal}
          >
            <Download size={14} strokeWidth={2.1} />
            <span>Install App</span>
          </button>

          <button
            type="button"
            className="landing-icon-btn"
            id="btn-open-site-menu"
            aria-label="Open menu"
            onClick={onOpenMenuDrawer}
          >
            <Menu size={18} strokeWidth={2} />
          </button>
        </div>
      </header>

      {/* Main Hero & Controls */}
      <main className="landing-main">
        <div className="landing-col">
          <section className="landing-copy">
            <h1 className="landing-h1">
              Meet a
              <br />
              Stranger
            </h1>

            <div className="landing-script-row">
              <span className="landing-script">Anytime.</span>
              <svg
                className="landing-script-line"
                viewBox="0 0 210 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 11C64 4.5 142 3 207 4.5"
                  stroke={isDark ? '#22C55E' : '#C8673C'}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <p className="landing-sub">
              Voice call or chat —
              <br />
              just one click away.
            </p>
          </section>

          <section className="landing-controls" aria-label="Start Matching">
            <div className="landing-mode-grid">
              <button
                type="button"
                id="btn-mode-voice"
                className={`landing-mode-btn ${selectedMode === 'voice' ? 'is-active' : ''}`}
                onClick={() => onSelectMode('voice')}
              >
                <span className="landing-mode-left">
                  <Phone size={17} strokeWidth={2} className="landing-mode-icon" />
                  <span>Voice Call</span>
                </span>
                <ChevronRight size={15} className="muted-icon" />
              </button>

              <button
                type="button"
                id="btn-mode-chat"
                className={`landing-mode-btn ${selectedMode === 'chat' ? 'is-active' : ''}`}
                onClick={() => onSelectMode('chat')}
              >
                <span className="landing-mode-left">
                  <MessageSquare size={17} strokeWidth={2} className="landing-mode-icon" />
                  <span>Text Chat</span>
                </span>
                <ChevronRight size={15} className="muted-icon" />
              </button>
            </div>

            <div className="landing-consent">
              <label className="consent-check">
                <input
                  type="checkbox"
                  id="chk-18-plus"
                  className="clean-checkbox"
                  checked={is18Plus}
                  onChange={(e) => onToggle18Plus(e.target.checked)}
                />
                <span>I am 18+</span>
              </label>

              <label className="consent-check">
                <input
                  type="checkbox"
                  id="chk-rules"
                  className="clean-checkbox"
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

            <button
              type="button"
              id="btn-find-stranger"
              className="landing-cta"
              disabled={!canStart}
              onClick={onStartMatching}
            >
              <span>Find Stranger</span>
              <ArrowRight size={18} strokeWidth={2} />
            </button>

            <div className="landing-active-row">
              <div className="avatar-stack">
                <img src={APP_IMAGES.avatar2} alt="Active user" />
                <img src={APP_IMAGES.avatar1} alt="Active user" />
                <img src={APP_IMAGES.avatar4} alt="Active user" />
              </div>
              <span className="landing-active-text">
                <span className="dot-online" />
                <strong>{onlineCount.toLocaleString()}</strong> active now
              </span>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

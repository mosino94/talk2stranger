import React from 'react';
import {
  ArrowRight,
  ChevronRight,
  Download,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  SlidersHorizontal,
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
  prefs,
  onStartMatching,
  onOpenMenuDrawer,
  onOpenRulesPage,
  onOpenInstallModal,
  onOpenPrefsModal,
  onToggleTheme,
}) => {
  const canStart = is18Plus && agreedRules;
  const isDark = theme === 'dark';

  return (
    <div
      className={`landing-page ${isDark ? 'landing-page--dark' : ''}`}
      id="landing-page"
    >
      {/* Responsive Editorial Hero Background (Light Sunset Pier / Dark Night Lake) */}
      <div className="landing-bg" aria-hidden="true">
        {isDark ? (
          <img
            src={APP_IMAGES.lakeDark}
            alt=""
            className="landing-bg-img"
            style={{ objectPosition: 'center 65%' }}
          />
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
        <div className="landing-bg-scrim" />
      </div>

      {/* Top Navigation Bar */}
      <header className="landing-nav">
        <div className="landing-brand-pill">
          <BrandLogo greenWave={isDark} />
        </div>

        <div className="online-badge" aria-live="polite">
          <span className="online-dot" />
          <span>{onlineCount.toLocaleString()} online</span>
        </div>

        <div className="landing-nav-actions">
          <button
            type="button"
            className="icon-circle-light landing-theme-btn"
            id="btn-landing-theme"
            aria-label="Toggle Dark or Light mode"
            title={isDark ? 'Switch to Golden Sunset' : 'Switch to Night Lake Dark'}
            onClick={onToggleTheme}
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            type="button"
            className="install-pill"
            id="btn-install-app"
            onClick={onOpenInstallModal}
          >
            <Download size={14} />
            <span>Install App</span>
          </button>

          <button
            type="button"
            className="icon-circle-light menu-trigger-btn"
            id="btn-open-site-menu"
            aria-label="Open menu for Blog, Safety, Terms and About"
            title="Menu (Updates, Safety, Terms, About)"
            onClick={onOpenMenuDrawer}
          >
            <Menu size={17} strokeWidth={2.2} />
          </button>
        </div>
      </header>

      {/* Main Hero & Quick Match Controls */}
      <main className="landing-main">
        <div className="landing-hero-col">
          <section className="landing-headline-wrap">
            <h1 className="landing-h1">
              Meet a
              <br />
              Stranger
            </h1>

            <div className="landing-script-row">
              <span className="landing-script">
                Anytime.
                <svg
                  className="landing-script-underline"
                  viewBox="0 0 220 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 9.5C56 3.5 148 2.5 216 8.5"
                    stroke={isDark ? '#E8925A' : '#C86A3A'}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <svg
                className="landing-heart"
                width="26"
                height="26"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M14 23.5C14 23.5 4.5 17 4.5 10.5C4.5 7.4 6.9 5 9.8 5C11.8 5 13.4 6.1 14 7.7C14.6 6.1 16.2 5 18.2 5C21.1 5 23.5 7.4 23.5 10.5C23.5 17 14 23.5 14 23.5Z"
                  stroke={isDark ? '#E8925A' : '#CF7243'}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <p className="landing-subtitle">
              Voice call or chat —
              <br />
              just one click away.
            </p>
          </section>

          <section className="landing-controls-block" aria-label="Start Matching">
            {/* Frosted Liquid-Glass Mode Selector Pills */}
            <div className="mode-pills-row">
              <button
                type="button"
                id="btn-mode-voice"
                className={`mode-glass-pill ${selectedMode === 'voice' ? 'is-active' : ''}`}
                onClick={() => onSelectMode('voice')}
              >
                <span className="mode-glass-left">
                  <Phone size={18} />
                  <span>Voice Call</span>
                </span>
                <ChevronRight size={17} opacity={0.65} />
              </button>

              <button
                type="button"
                id="btn-mode-chat"
                className={`mode-glass-pill ${selectedMode === 'chat' ? 'is-active' : ''}`}
                onClick={() => onSelectMode('chat')}
              >
                <span className="mode-glass-left">
                  <MessageCircle size={18} />
                  <span>Text Chat</span>
                </span>
                <ChevronRight size={17} opacity={0.65} />
              </button>
            </div>

            {/* 18+ & Rules Checkboxes */}
            <div className="consent-row">
              <label className="consent-check">
                <input
                  type="checkbox"
                  id="chk-18-plus"
                  checked={is18Plus}
                  onChange={(e) => onToggle18Plus(e.target.checked)}
                />
                <span>I am 18+</span>
              </label>

              <label className="consent-check">
                <input
                  type="checkbox"
                  id="chk-rules"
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

            {/* Primary CTA Button */}
            <button
              type="button"
              id="btn-find-stranger"
              className="find-cta-btn"
              disabled={!canStart}
              onClick={onStartMatching}
            >
              <span>Find Stranger</span>
              <ArrowRight size={20} />
            </button>

            {/* Active Users Social Proof + Filter Trigger */}
            <div className="landing-footer-strip">
              <div className="avatar-stack-wrap">
                <div className="avatar-stack">
                  <img src={APP_IMAGES.avatar1} alt="Active member" />
                  <img src={APP_IMAGES.avatar2} alt="Active member" />
                  <img src={APP_IMAGES.avatar3} alt="Active member" />
                </div>
                <span className="active-now-text">
                  <span className="online-dot" />
                  {onlineCount.toLocaleString()} active now
                </span>
              </div>

              <button
                type="button"
                id="btn-open-filters"
                className="prefs-chip-btn"
                onClick={onOpenPrefsModal}
              >
                <SlidersHorizontal size={14} />
                <span>
                  {prefs.interests.length > 0
                    ? `${prefs.interests.length} Tags`
                    : 'Global'}
                </span>
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

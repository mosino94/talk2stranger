import React from 'react';
import {
  ArrowRight,
  ChevronRight,
  Download,
  Menu,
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
}) => {
  const canStart = is18Plus && agreedRules;
  const isDark = theme === 'dark';

  return (
    <div
      className={`landing-page ${isDark ? 'landing-page--dark' : ''}`}
      id="landing-page"
    >
      {/* Exact Golden-Hour Sunset Pier Photography */}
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

      {/* Top Navigation Bar (1:1 match to pasted_3.png) */}
      <header className="landing-nav">
        <div className="landing-brand-pill">
          <BrandLogo greenWave={isDark} />
        </div>

        <div className="online-inline-stat" aria-live="polite">
          <span className="online-dot" />
          <span>{onlineCount.toLocaleString()} online</span>
        </div>

        <div className="landing-nav-actions">
          <button
            type="button"
            className="install-pill"
            id="btn-install-app"
            onClick={onOpenInstallModal}
          >
            <Download size={14} strokeWidth={2.2} />
            <span>Install App</span>
          </button>

          <button
            type="button"
            className="icon-circle-light menu-trigger-btn"
            id="btn-open-site-menu"
            aria-label="Open menu"
            onClick={onOpenMenuDrawer}
          >
            <Menu size={18} strokeWidth={2.2} />
          </button>
        </div>
      </header>

      {/* Main Hero & Quick Match Controls (1:1 match to pasted_3.png) */}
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
                  viewBox="0 0 240 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6 15.5C68 8.5 156 5.2 232 3.8"
                    stroke={isDark ? '#E8925A' : '#CB6A3A'}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <svg
                className="landing-heart"
                width="24"
                height="24"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M14.2 22.8C14.2 22.8 5.2 17.2 5.4 10.6C5.5 7.7 7.8 5.4 10.5 5.5C12.4 5.6 13.8 6.8 14.3 8.3C15.1 6.7 16.7 5.4 18.7 5.5C21.5 5.6 23.6 8 23.4 11C23.1 17.4 14.2 22.8 14.2 22.8Z"
                  stroke={isDark ? '#E8925A' : '#CB6A3A'}
                  strokeWidth="2"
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
            {/* 3D Rim-Lit Frosted Liquid-Glass Capsules (exact pasted_3.png) */}
            <div className="mode-pills-row">
              <button
                type="button"
                id="btn-mode-voice"
                className={`mode-glass-pill ${selectedMode === 'voice' ? 'is-active' : ''}`}
                onClick={() => onSelectMode('voice')}
              >
                <span className="mode-glass-left">
                  <PhoneFilledIcon size={22} className="mode-filled-icon" />
                  <span>Voice Call</span>
                </span>
                <ChevronRight size={17} strokeWidth={2} opacity={0.72} />
              </button>

              <button
                type="button"
                id="btn-mode-chat"
                className={`mode-glass-pill ${selectedMode === 'chat' ? 'is-active' : ''}`}
                onClick={() => onSelectMode('chat')}
              >
                <span className="mode-glass-left">
                  <ChatBubbleFilledIcon size={23} className="mode-filled-icon" />
                  <span>Text Chat</span>
                </span>
                <ChevronRight size={17} strokeWidth={2} opacity={0.72} />
              </button>
            </div>

            {/* Clean Rounded-Square Checkboxes over Soft Warm Blur (exact pasted_3.png) */}
            <div className="consent-row-bare">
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

            {/* Deep Charcoal-Navy Pill Button (exact pasted_3.png) */}
            <button
              type="button"
              id="btn-find-stranger"
              className="find-cta-btn"
              disabled={!canStart}
              onClick={onStartMatching}
            >
              <span>Find Stranger</span>
              <ArrowRight size={19} strokeWidth={2} />
            </button>

            {/* Bottom Active Members Row (exact pasted_3.png) */}
            <div className="landing-footer-exact">
              <div className="avatar-stack">
                <img src={APP_IMAGES.avatar2} alt="Active member" />
                <img src={APP_IMAGES.avatar1} alt="Active member" />
                <img src={APP_IMAGES.avatar4} alt="Active member" />
              </div>
              <span className="active-now-text">
                <span className="online-dot" />
                {onlineCount.toLocaleString()} active now
              </span>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

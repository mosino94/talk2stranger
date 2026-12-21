import React from 'react';
import {
  ArrowRight,
  ChevronRight,
  Download,
  Menu,
  ShieldCheck,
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
      {/* Editorial Architectural Coastal Terrace Photography (Light & Dark) */}
      <div className="landing-bg" aria-hidden="true">
        {isDark ? (
          <img
            src={APP_IMAGES.heroDark}
            alt=""
            className="landing-bg-img landing-bg-img--dark"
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

      {/* Top Glass Header — Frosted Blur Logo Pill + Top Blurred Online Pill */}
      <header className="landing-nav">
        <div className="landing-brand-pill">
          <BrandLogo greenWave />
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
              <span className="landing-script">Anytime.</span>
              <span className="landing-accent-dot" aria-hidden="true" />
            </div>

            <p className="landing-subtitle">
              Voice call or chat —
              <br />
              just one click away.
            </p>
          </section>

          <section className="landing-controls-block" aria-label="Start Matching">
            {/* Glossy Liquid-Glass Mode Pills */}
            <div className="mode-pills-row">
              <button
                type="button"
                id="btn-mode-voice"
                className={`mode-glass-pill ${selectedMode === 'voice' ? 'is-active' : ''}`}
                onClick={() => onSelectMode('voice')}
              >
                <span className="mode-glass-left">
                  <PhoneFilledIcon size={20} className="mode-filled-icon" />
                  <span>Voice Call</span>
                </span>
                <ChevronRight size={16} strokeWidth={2.1} opacity={0.7} />
              </button>

              <button
                type="button"
                id="btn-mode-chat"
                className={`mode-glass-pill ${selectedMode === 'chat' ? 'is-active' : ''}`}
                onClick={() => onSelectMode('chat')}
              >
                <span className="mode-glass-left">
                  <ChatBubbleFilledIcon size={21} className="mode-filled-icon" />
                  <span>Text Chat</span>
                </span>
                <ChevronRight size={16} strokeWidth={2.1} opacity={0.7} />
              </button>
            </div>

            {/* Clean Consent Checkboxes */}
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

            {/* Glossy Obsidian / Emerald Primary CTA */}
            <button
              type="button"
              id="btn-find-stranger"
              className="find-cta-btn"
              disabled={!canStart}
              onClick={onStartMatching}
            >
              <span>Find Stranger</span>
              <ArrowRight size={18} strokeWidth={2.2} />
            </button>

            {/* Clean International Trust Row (no duplicate online pill!) */}
            <div className="landing-trust-row">
              <div className="avatar-stack">
                <img src={APP_IMAGES.avatar2} alt="Member" />
                <img src={APP_IMAGES.avatar1} alt="Member" />
                <img src={APP_IMAGES.avatar4} alt="Member" />
              </div>
              <span className="landing-trust-text">
                <ShieldCheck size={14} className="landing-trust-icon" />
                <span>Encrypted HD voice · Zero sign-up · 140+ countries</span>
              </span>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

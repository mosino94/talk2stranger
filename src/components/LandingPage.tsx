import React from 'react';
import {
  ArrowRight,
  ChevronRight,
  Download,
  Globe2,
  Menu,
  Moon,
  Sun,
} from 'lucide-react';
import type { MatchMode, ThemeMode, UserPreferences } from '../types/app';
import { APP_IMAGES } from '../assets/images';
import { BrandLogo } from './BrandLogo';
import { ShareFriendsCard } from './ShareFriendsCard';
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
      className={`landing-page-v2 ${isDark ? 'landing-page-v2--dark' : 'landing-page-v2--light'}`}
      id="landing-page"
    >
      {/* Pure Animated Silk-Aurora Background (Zero photo clutter!) */}
      <div className="landing-aurora-bg" aria-hidden="true">
        <span className="aurora-orb aurora-orb--1" />
        <span className="aurora-orb aurora-orb--2" />
        <span className="aurora-orb aurora-orb--3" />
        <span className="aurora-orb aurora-orb--4" />
        <div className="aurora-mesh-overlay" />
      </div>

      {/* Top Glass Header — Exact Logo & Online Pill (pasted.png) */}
      <header className="landing-v2-nav">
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
            className="landing-v2-icon-btn landing-v2-theme-btn"
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            onClick={onToggleTheme}
          >
            {isDark ? <Sun size={16} strokeWidth={2} /> : <Moon size={16} strokeWidth={2} />}
          </button>

          <button
            type="button"
            className="install-pill-v2"
            id="btn-install-app"
            aria-label="Install App"
            onClick={onOpenInstallModal}
          >
            <Download size={14} strokeWidth={2.2} />
            <span>Install App</span>
          </button>

          <button
            type="button"
            className="landing-v2-icon-btn menu-trigger-btn"
            id="btn-open-site-menu"
            aria-label="Open menu"
            onClick={onOpenMenuDrawer}
          >
            <Menu size={18} strokeWidth={2.1} />
          </button>
        </div>
      </header>

      {/* Main Responsive 2-Column Editorial Grid (Mobile / Tablet / PC) */}
      <main className="landing-v2-main">
        {/* Left Column: Hero Copy + Controls */}
        <div className="landing-v2-hero">
          <div className="landing-v2-kicker">
            <Globe2 size={13} strokeWidth={2.1} />
            <span>Anonymous · Instant · Worldwide</span>
          </div>

          <h1 className="landing-v2-h1">
            Real Voices.
            <br />
            New Worlds.
          </h1>

          <div className="landing-v2-accent-wrap">
            <span className="landing-v2-italic">Instantly.</span>
            <svg
              className="landing-v2-underline"
              viewBox="0 0 260 18"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 13.5C72 5.5 170 3.2 256 7"
                stroke="url(#heroLineGrad)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="heroLineGrad" x1="0" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor={isDark ? '#818CF8' : '#4F46E5'} />
                  <stop offset="55%" stopColor={isDark ? '#C084FC' : '#7C3AED'} />
                  <stop offset="100%" stopColor={isDark ? '#FDBA74' : '#E11D48'} stopOpacity="0.85" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <p className="landing-v2-subtitle">
            Spark a genuine voice call or live chat — one tap, zero sign-up.
          </p>

          <section className="landing-v2-controls" aria-label="Start Matching">
            {/* Glossy Frosted Mode Pills (Classy Midnight Navy / Indigo Accent) */}
            <div className="mode-pills-v2">
              <button
                type="button"
                id="btn-mode-voice"
                className={`mode-pill-v2 ${selectedMode === 'voice' ? 'is-active' : ''}`}
                onClick={() => onSelectMode('voice')}
              >
                <span className="mode-pill-v2-left">
                  <PhoneFilledIcon size={19} className="mode-v2-icon" />
                  <span>Voice Call</span>
                </span>
                <ChevronRight size={16} strokeWidth={2} opacity={0.6} />
              </button>

              <button
                type="button"
                id="btn-mode-chat"
                className={`mode-pill-v2 ${selectedMode === 'chat' ? 'is-active' : ''}`}
                onClick={() => onSelectMode('chat')}
              >
                <span className="mode-pill-v2-left">
                  <ChatBubbleFilledIcon size={20} className="mode-v2-icon" />
                  <span>Text Chat</span>
                </span>
                <ChevronRight size={16} strokeWidth={2} opacity={0.6} />
              </button>
            </div>

            {/* Clean Consent Checkboxes */}
            <div className="consent-row-v2">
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

            {/* Primary CTA Button */}
            <button
              type="button"
              id="btn-find-stranger"
              className="find-cta-v2"
              disabled={!canStart}
              onClick={onStartMatching}
            >
              <span>Find Stranger</span>
              <ArrowRight size={18} strokeWidth={2.2} />
            </button>

            {/* Restored Active Members Row (1,262+ active now) */}
            <div className="active-now-row-v2">
              <div className="avatar-stack">
                <img src={APP_IMAGES.avatar2} alt="Active member" />
                <img src={APP_IMAGES.avatar1} alt="Active member" />
                <img src={APP_IMAGES.avatar4} alt="Active member" />
              </div>
              <span className="active-now-label-v2">
                <span className="online-halo-dot" aria-hidden="true">
                  <span className="online-halo-core" />
                </span>
                <strong>{onlineCount.toLocaleString()}+</strong> active now
              </span>
            </div>
          </section>
        </div>

        {/* Right Column: Glossy Live Voice Card + Custom SVG ShareFriendsCard */}
        <aside className="landing-v2-visual" aria-label="Community preview">
          <div className="hero-glass-stage-card">
            <div className="stage-card-head">
              <span className="stage-card-chip">
                <span className="online-halo-dot" aria-hidden="true">
                  <span className="online-halo-core" />
                </span>
                <span>Live HD Voice</span>
              </span>
              <span className="stage-card-meta">140+ countries</span>
            </div>

            {/* Subtle Animated Equalizer Wave Orb */}
            <div className="stage-card-orb" aria-hidden="true">
              <div className="stage-orb-ring stage-orb-ring--2" />
              <div className="stage-orb-ring stage-orb-ring--1" />
              <div className="stage-orb-eq">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="stage-card-footer">
              <div className="stage-card-avatar-pair">
                <img src={APP_IMAGES.avatar1} alt="" />
                <img src={APP_IMAGES.avatar3} alt="" />
              </div>
              <div className="stage-card-caption">
                <strong>Crystal-clear private calls</strong>
                <span>Zero logs · Encrypted peer audio</span>
              </div>
            </div>
          </div>

          <ShareFriendsCard />
        </aside>
      </main>
    </div>
  );
};

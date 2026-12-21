import React, { useEffect, useState } from 'react';
import {
  Cake,
  Check,
  Filter,
  Gamepad2,
  Lightbulb,
  MapPin,
  MoreVertical,
  Music,
  Plane,
  Star,
  User,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import type { MatchMode, ThemeMode, UserPreferences } from '../types/app';
import { APP_IMAGES } from '../assets/images';
import { BrandLogo } from './BrandLogo';

interface SearchingScreenProps {
  mode: MatchMode;
  theme: ThemeMode;
  prefs: UserPreferences;
  queueHint?: string;
  showDemoFallback?: boolean;
  onInstantDemo?: () => void;
  onCancel: () => void;
  onOpenPrefs: () => void;
  onOpenSettings?: () => void;
}

export const SearchingScreen: React.FC<SearchingScreenProps> = ({
  mode,
  theme,
  prefs,
  queueHint,
  showDemoFallback = false,
  onInstantDemo,
  onCancel,
  onOpenPrefs,
  onOpenSettings,
}) => {
  const [filterStep, setFilterStep] = useState(3);

  useEffect(() => {
    setFilterStep(3);
    const t1 = window.setTimeout(() => setFilterStep(4), 1400);
    const t2 = window.setTimeout(() => setFilterStep(5), 2800);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [mode, prefs.region, prefs.language]);

  const locationLabel =
    prefs.region && prefs.region !== 'Worldwide' ? prefs.region : 'Worldwide';

  const handleOpenSettings = () => {
    if (onOpenSettings) {
      onOpenSettings();
    } else {
      onOpenPrefs();
    }
  };

  const displayTags =
    prefs.interests.length >= 3
      ? prefs.interests.slice(0, 3)
      : ['Music', 'Gaming', 'Travel'];

  const tagIcon = (tag: string) => {
    const t = tag.toLowerCase();
    if (t.includes('music')) return <Music size={11} strokeWidth={2.2} />;
    if (t.includes('game') || t.includes('gaming')) return <Gamepad2 size={11} strokeWidth={2.2} />;
    return <Plane size={11} strokeWidth={2.2} />;
  };

  return (
    <div
      className={`searching-stage ${
        theme === 'dark' ? 'searching-stage--dark' : 'searching-stage--light'
      }`}
      id="searching-screen"
    >
      {/* Atmospheric Sunset Lake / Dark Obsidian Horizon Backdrop */}
      <img
        src={theme === 'dark' ? APP_IMAGES.heroDark : APP_IMAGES.lakeLight}
        alt=""
        className="searching-bg-img"
      />
      <div className="searching-bg-scrim" aria-hidden="true" />

      {/* Top Bar — Exact Symmetrical Logo + Circular Filter Button */}
      <header className="searching-topbar">
        <BrandLogo greenWave className="searching-brand-logo" />

        <button
          type="button"
          className="searching-more-btn"
          aria-label="Search filters"
          title="Adjust search filters"
          onClick={onOpenPrefs}
        >
          <MoreVertical size={18} strokeWidth={2.1} />
        </button>
      </header>

      {/* Main Content */}
      <div className="searching-body">
        {/* Concentric Emerald Radar with Magnifying Glass + */}
        <div className="searching-radar" aria-hidden="true">
          <svg className="searching-radar-arcs" viewBox="0 0 220 220">
            <circle
              cx="110"
              cy="110"
              r="92"
              fill="none"
              stroke="rgba(34,197,94,0.14)"
              strokeWidth="1.5"
            />
            <path
              d="M 110 18 A 92 92 0 0 1 196 76"
              fill="none"
              stroke="#22C55E"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M 110 202 A 92 92 0 0 1 24 144"
              fill="none"
              stroke="#4ADE80"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="196" cy="112" r="5" fill="#16A34A" />
            <circle cx="38" cy="158" r="3.5" fill="#4ADE80" />
            <circle cx="52" cy="48" r="4" fill="#16A34A" />
          </svg>
          <div className="searching-radar-ring searching-radar-ring--outer" />
          <div className="searching-radar-ring searching-radar-ring--mid" />
          <div className="searching-radar-core">
            <ZoomIn size={30} strokeWidth={2.3} />
          </div>
        </div>

        <h2 className="searching-headline">Finding someone...</h2>
        <p className="searching-subtitle">
          {queueHint ||
            (mode === 'voice'
              ? 'Matching you with a random stranger'
              : 'Matching you for a live text chat')}
        </p>

        {/* Frosted 5-Icon Filter Card (1:1 match to pasted.png) */}
        <div className="filter-glass-card">
          <div className="filter-progress-head">
            <span className="filter-progress-label">
              <Filter size={14} strokeWidth={2.1} />
              <span>Applying your filters...</span>
            </span>
            <span className="filter-progress-badge">{filterStep} / 5</span>
          </div>

          <div className="filter-icons-grid">
            <div className="filter-icon-cell">
              <span className="filter-icon-pill is-done">
                <Check size={13} strokeWidth={3} />
              </span>
              <span className="filter-step-text">Online Users</span>
            </div>

            <div className="filter-icon-cell">
              <span className="filter-icon-pill">
                <MapPin size={15} strokeWidth={2.2} />
              </span>
              <span className="filter-step-text">{locationLabel}</span>
            </div>

            <div className="filter-icon-cell">
              <span className="filter-icon-pill">
                <Cake size={15} strokeWidth={2.1} />
              </span>
              <span className="filter-step-text">18+</span>
            </div>

            <div className="filter-icon-cell">
              <span className={`filter-icon-pill ${filterStep >= 4 ? 'is-active' : ''}`}>
                <Users size={15} strokeWidth={2.1} />
              </span>
              <span className="filter-step-text">Any Gender</span>
            </div>

            <div className="filter-icon-cell">
              <span className={`filter-icon-pill ${filterStep >= 5 ? 'is-active' : ''}`}>
                <Star size={15} strokeWidth={2.1} />
              </span>
              <span className="filter-step-text">Any Interests</span>
            </div>
          </div>
        </div>

        {/* Centerpiece: 3 Stacked Frosted Liquid-Glass Stranger Profile Cards (1:1 pasted.png) */}
        <div className="card-stack-stage" aria-hidden="true">
          <svg className="card-stack-orbit" viewBox="0 0 360 240">
            <ellipse
              cx="180"
              cy="128"
              rx="156"
              ry="46"
              transform="rotate(-11 180 128)"
              fill="none"
              stroke="rgba(167, 243, 208, 0.85)"
              strokeWidth="1.8"
            />
            <circle cx="38" cy="112" r="3" fill="#FFFBEB" />
            <circle cx="316" cy="86" r="2.5" fill="#D1FAE5" />
          </svg>

          <span className="stack-sparkle stack-sparkle--1">✦</span>
          <span className="stack-sparkle stack-sparkle--2">✦</span>

          <div className="frosted-ghost-card frosted-ghost-card--back" />
          <div className="frosted-ghost-card frosted-ghost-card--mid" />

          <div className="frosted-profile-card">
            <span className="frosted-card-online">
              <span className="frosted-online-ring" />
              <span>Online</span>
            </span>

            <div className="frosted-card-avatar">
              <User size={52} strokeWidth={1.5} />
            </div>

            <div className="frosted-skeleton-lines">
              <span className="sk-line sk-line--1" />
              <span className="sk-line sk-line--2" />
              <span className="sk-line sk-line--3" />
            </div>

            <div className="frosted-card-tags">
              {displayTags.map((tag) => (
                <span key={tag} className="frosted-tag-pill">
                  {tagIcon(tag)}
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Double-Rim Frosted Cancel Search Pill */}
        <div className="searching-actions">
          <button
            type="button"
            id="btn-cancel-search"
            className="searching-cancel-double"
            onClick={onCancel}
          >
            <X size={16} strokeWidth={2.2} />
            <span>Cancel Search</span>
          </button>

          {showDemoFallback && onInstantDemo && (
            <button
              type="button"
              id="btn-try-demo-match"
              className="searching-demo-pill"
              onClick={onInstantDemo}
            >
              Solo Testing? Try Instant Demo Partner
            </button>
          )}
        </div>

        {/* Tip Pill (placed BELOW Cancel Search per pasted.png) */}
        <div className="searching-tip-pill">
          <Lightbulb size={14} className="searching-tip-icon" />
          <span>
            Tip: You can adjust your search filters in{' '}
            <button
              type="button"
              className="searching-tip-link"
              onClick={handleOpenSettings}
            >
              Settings
            </button>
          </span>
        </div>
      </div>
    </div>
  );
};

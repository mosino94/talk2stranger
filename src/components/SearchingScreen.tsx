import React, { useEffect, useState } from 'react';
import {
  Check,
  Filter,
  Globe,
  Lightbulb,
  MapPin,
  MoreVertical,
  User,
  X,
} from 'lucide-react';
import type { MatchMode, ThemeMode, UserPreferences } from '../types/app';
import { APP_IMAGES } from '../assets/images';
import { FriendsFilledIcon } from './NativeIcons';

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

  return (
    <div
      className={`searching-stage ${
        theme === 'dark' ? 'searching-stage--dark' : 'searching-stage--light'
      }`}
      id="searching-screen"
    >
      {/* Atmospheric Golden Sunset / Dark Obsidian Lake Backdrop */}
      <img
        src={APP_IMAGES.lakeLight}
        alt=""
        className="searching-bg-img"
      />
      <div className="searching-bg-scrim" aria-hidden="true" />
      <div className="searching-glow-ray" aria-hidden="true" />

      {/* Top Header (1:1 match to pasted_4.png) */}
      <header className="searching-topbar">
        <div className="searching-brand">
          <span className="searching-brand-badge" aria-hidden="true">
            <span className="searching-brand-orbit" />
            <FriendsFilledIcon size={20} />
          </span>
          <span className="searching-brand-text">Talk2Stranger</span>
        </div>

        <button
          type="button"
          className="searching-more-btn"
          aria-label="Search filters"
          title="Adjust search filters"
          onClick={onOpenPrefs}
        >
          <MoreVertical size={19} strokeWidth={2.1} />
        </button>
      </header>

      {/* Main Content */}
      <div className="searching-body">
        {/* Concentric Emerald Radar Hero */}
        <div className="searching-radar" aria-hidden="true">
          <svg className="searching-radar-arcs" viewBox="0 0 220 220">
            <circle
              cx="110"
              cy="110"
              r="98"
              fill="none"
              stroke="rgba(34,197,94,0.16)"
              strokeWidth="1.5"
            />
            <path
              d="M 110 12 A 98 98 0 0 1 200 72"
              fill="none"
              stroke="#22C55E"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M 110 208 A 98 98 0 0 1 20 148"
              fill="none"
              stroke="#22C55E"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="204" cy="108" r="6" fill="#22C55E" />
            <circle cx="48" cy="176" r="4.5" fill="#4ADE80" />
          </svg>
          <div className="searching-radar-ring searching-radar-ring--outer" />
          <div className="searching-radar-ring searching-radar-ring--mid" />
          <div className="searching-radar-core">
            <FriendsFilledIcon size={40} />
          </div>
        </div>

        <h2 className="searching-headline">Finding someone...</h2>
        <p className="searching-subtitle">
          <span>
            {queueHint ||
              (mode === 'voice'
                ? 'Matching you with a random stranger'
                : 'Finding a live text chat partner')}
          </span>
          <span className="searching-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </p>

        {/* Filter Progress Glass Card (Applying your filters... 3/5 -> 5/5) */}
        <div className="filter-progress-card">
          <div className="filter-progress-head">
            <span className="filter-progress-label">
              <Filter size={15} strokeWidth={2.1} />
              <span>Applying your filters...</span>
            </span>
            <span className="filter-progress-badge">{filterStep} / 5</span>
          </div>

          <div className="filter-steps-grid">
            <div className="filter-step-item">
              <span className="filter-step-circle is-done">
                <Check size={14} strokeWidth={3} />
              </span>
              <span className="filter-step-text">
                <Globe size={11} />
                <span>Online Users</span>
              </span>
            </div>

            <div className="filter-step-item">
              <span className="filter-step-circle is-done">
                <Check size={14} strokeWidth={3} />
              </span>
              <span className="filter-step-text">
                <MapPin size={11} />
                <span>{locationLabel}</span>
              </span>
            </div>

            <div className="filter-step-item">
              <span className="filter-step-circle is-done">
                <Check size={14} strokeWidth={3} />
              </span>
              <span className="filter-step-text">18+</span>
            </div>

            <div className="filter-step-item">
              <span
                className={`filter-step-circle ${
                  filterStep >= 4 ? 'is-done' : 'is-checking'
                }`}
              >
                {filterStep >= 4 && <Check size={14} strokeWidth={3} />}
              </span>
              <span className="filter-step-text">Gender</span>
            </div>

            <div className="filter-step-item">
              <span
                className={`filter-step-circle ${
                  filterStep >= 5
                    ? 'is-done'
                    : filterStep === 4
                      ? 'is-checking'
                      : 'is-pending'
                }`}
              >
                {filterStep >= 5 && <Check size={14} strokeWidth={3} />}
              </span>
              <span className="filter-step-text">Interests</span>
            </div>
          </div>
        </div>

        {/* Glowing 3D Emerald Earth Globe + Floating Orbiting Avatars */}
        <div className="globe-orbit-stage" aria-hidden="true">
          <div className="globe-ambient-halo" />

          <svg className="globe-orbits-svg" viewBox="0 0 360 210">
            <defs>
              <linearGradient id="orbitGlowA" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(167,243,208,0.15)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.92)" />
                <stop offset="100%" stopColor="rgba(74,222,128,0.35)" />
              </linearGradient>
              <radialGradient id="earthSphere" cx="42%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#99F6E4" />
                <stop offset="28%" stopColor="#22C55E" />
                <stop offset="68%" stopColor="#0E6F4E" />
                <stop offset="100%" stopColor="#063929" />
              </radialGradient>
              <radialGradient id="earthRim" cx="50%" cy="50%" r="50%">
                <stop offset="82%" stopColor="rgba(167,243,208,0)" />
                <stop offset="96%" stopColor="rgba(167,243,208,0.45)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.8)" />
              </radialGradient>
              <clipPath id="earthClip">
                <circle cx="180" cy="106" r="68" />
              </clipPath>
            </defs>

            {/* Back orbital rings */}
            <ellipse
              cx="180"
              cy="112"
              rx="132"
              ry="34"
              transform="rotate(-9 180 112)"
              fill="none"
              stroke="url(#orbitGlowA)"
              strokeWidth="1.5"
              opacity="0.7"
            />
            <ellipse
              cx="180"
              cy="114"
              rx="106"
              ry="24"
              transform="rotate(14 180 114)"
              fill="none"
              stroke="rgba(255,255,255,0.58)"
              strokeWidth="1.2"
              opacity="0.65"
            />

            {/* Emerald 3D Earth Sphere */}
            <circle cx="180" cy="106" r="68" fill="url(#earthSphere)" />

            {/* Stylized luminous continent clusters & meridian glow */}
            <g clipPath="url(#earthClip)" opacity="0.62">
              <path
                d="M142 60c14-4 29 0 36 8 7 8 4 17-3 22-8 5-17 2-25 8-6 5-5 12-10 15-7 4-15-6-16-17-1-15 4-32 18-36Z"
                fill="#A7F3D0"
                opacity="0.45"
              />
              <path
                d="M180 96c16-6 31 0 35 12 4 13-3 30-15 44-7 9-16 8-19-2-3-10-1-20-6-29-5-8-5-21 5-25Z"
                fill="#6EE7B7"
                opacity="0.48"
              />
              <path
                d="M168 48c18-5 42-2 52 10 8 9 7 24-4 29-12 6-26 3-38-4-12-7-22-18-10-35Z"
                fill="#BBF7D0"
                opacity="0.4"
              />
              <circle cx="192" cy="72" r="2.2" fill="#FFFFFF" opacity="0.95" />
              <circle cx="164" cy="82" r="1.8" fill="#FFFFFF" opacity="0.9" />
              <circle cx="204" cy="96" r="2" fill="#FFFFFF" opacity="0.88" />
              <circle cx="186" cy="118" r="1.8" fill="#FFFFFF" opacity="0.85" />
              <circle cx="156" cy="108" r="1.6" fill="#FFFFFF" opacity="0.8" />
              <circle cx="212" cy="126" r="1.5" fill="#FFFFFF" opacity="0.8" />
              <ellipse
                cx="180"
                cy="106"
                rx="68"
                ry="22"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1"
              />
              <ellipse
                cx="180"
                cy="106"
                rx="32"
                ry="68"
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1"
              />
            </g>

            <circle cx="180" cy="106" r="68" fill="url(#earthRim)" />

            {/* Front orbital gleam */}
            <path
              d="M 52 126 Q 180 170 308 98"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </svg>

          {/* Floating Translucent Avatar Silhouette Bubbles */}
          <span className="orbit-avatar orbit-avatar--1">
            <User size={24} strokeWidth={1.6} />
          </span>
          <span className="orbit-avatar orbit-avatar--2">
            <User size={18} strokeWidth={1.7} />
          </span>
          <span className="orbit-avatar orbit-avatar--3">
            <User size={22} strokeWidth={1.6} />
          </span>
          <span className="orbit-avatar orbit-avatar--4">
            <User size={18} strokeWidth={1.7} />
          </span>
          <span className="orbit-avatar orbit-avatar--5">
            <User size={28} strokeWidth={1.5} />
          </span>
          <span className="orbit-avatar orbit-avatar--6">
            <User size={26} strokeWidth={1.5} />
          </span>
        </div>

        {/* Tip Pill */}
        <div className="searching-tip-pill">
          <Lightbulb size={15} className="searching-tip-icon" />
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

        {/* Cancel Search & Optional Demo Match */}
        <div className="searching-actions">
          <button
            type="button"
            id="btn-cancel-search"
            className="searching-cancel-pill"
            onClick={onCancel}
          >
            <span className="searching-cancel-circle">
              <X size={16} strokeWidth={2.2} />
            </span>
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
      </div>
    </div>
  );
};

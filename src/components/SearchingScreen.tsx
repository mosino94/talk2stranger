import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Cake,
  Check,
  Coffee,
  Cpu,
  Dumbbell,
  Filter,
  Film,
  Gamepad2,
  Headphones,
  Lightbulb,
  MapPin,
  MoreVertical,
  Music,
  Palette,
  Plane,
  Sparkles,
  Star,
  User,
  Users,
  Utensils,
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

interface PreviewCardItem {
  id: string;
  tags: string[];
  label: string;
}

const PREVIEW_DECK: PreviewCardItem[] = [
  { id: 'c1', tags: ['Music', 'Gaming', 'Travel'], label: 'Online' },
  { id: 'c2', tags: ['Coffee', 'Movies', 'Art'], label: 'Online' },
  { id: 'c3', tags: ['Tech', 'Lo-fi', 'Books'], label: 'Online' },
  { id: 'c4', tags: ['Fitness', 'Anime', 'Food'], label: 'Online' },
];

function renderTagIcon(tag: string) {
  const t = tag.toLowerCase();
  if (t.includes('music')) return <Music size={11} strokeWidth={2.2} />;
  if (t.includes('gam')) return <Gamepad2 size={11} strokeWidth={2.2} />;
  if (t.includes('coffee')) return <Coffee size={11} strokeWidth={2.2} />;
  if (t.includes('movie')) return <Film size={11} strokeWidth={2.2} />;
  if (t.includes('art')) return <Palette size={11} strokeWidth={2.2} />;
  if (t.includes('tech')) return <Cpu size={11} strokeWidth={2.2} />;
  if (t.includes('lo-fi')) return <Headphones size={11} strokeWidth={2.2} />;
  if (t.includes('book')) return <BookOpen size={11} strokeWidth={2.2} />;
  if (t.includes('fit')) return <Dumbbell size={11} strokeWidth={2.2} />;
  if (t.includes('anime')) return <Sparkles size={11} strokeWidth={2.2} />;
  if (t.includes('food')) return <Utensils size={11} strokeWidth={2.2} />;
  return <Plane size={11} strokeWidth={2.2} />;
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
  const [deckIndex, setDeckIndex] = useState(0);
  const [isSwipingOut, setIsSwipingOut] = useState(false);

  // Smooth filter progression 3/5 -> 4/5 -> 5/5
  useEffect(() => {
    setFilterStep(3);
    const t1 = window.setTimeout(() => setFilterStep(4), 1400);
    const t2 = window.setTimeout(() => setFilterStep(5), 2800);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [mode, prefs.region, prefs.language]);

  // Continuous live swiping card deck (cycles smoothly every 2.2s)
  useEffect(() => {
    let promoteTimer: number | null = null;
    const cycleTimer = window.setInterval(() => {
      setIsSwipingOut(true);
      promoteTimer = window.setTimeout(() => {
        setDeckIndex((prev) => (prev + 1) % PREVIEW_DECK.length);
        setIsSwipingOut(false);
      }, 520);
    }, 2200);

    return () => {
      window.clearInterval(cycleTimer);
      if (promoteTimer) window.clearTimeout(promoteTimer);
    };
  }, []);

  const locationLabel =
    prefs.region && prefs.region !== 'Worldwide' ? prefs.region : 'Worldwide';

  const handleOpenSettings = () => {
    if (onOpenSettings) {
      onOpenSettings();
    } else {
      onOpenPrefs();
    }
  };

  const frontCard = PREVIEW_DECK[deckIndex];
  const midCard = PREVIEW_DECK[(deckIndex + 1) % PREVIEW_DECK.length];
  const backCard = PREVIEW_DECK[(deckIndex + 2) % PREVIEW_DECK.length];

  const renderCardFace = (card: PreviewCardItem) => (
    <>
      <span className="frosted-card-online">
        <span className="frosted-online-ring" />
        <span>{card.label}</span>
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
        {card.tags.map((tag) => (
          <span key={tag} className="frosted-tag-pill">
            {renderTagIcon(tag)}
            <span>{tag}</span>
          </span>
        ))}
      </div>
    </>
  );

  return (
    <div
      className={`searching-stage ${
        theme === 'dark' ? 'searching-stage--dark' : 'searching-stage--light'
      }`}
      id="searching-screen"
    >
      {/* Atmospheric Sunset Lake / Midnight Boardwalk Backdrop */}
      <img
        src={theme === 'dark' ? APP_IMAGES.heroDark : APP_IMAGES.lakeLight}
        alt=""
        className="searching-bg-img"
      />
      <div className="searching-bg-scrim" aria-hidden="true" />

      {/* Top Bar — Pinned Far Left & Far Right */}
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
              stroke="rgba(34,197,94,0.16)"
              strokeWidth="1.5"
            />
            <path
              d="M 110 18 A 92 92 0 0 1 196 76"
              fill="none"
              stroke="#25D366"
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
            <ZoomIn size={28} strokeWidth={2.2} />
          </div>
        </div>

        <h2 className="searching-headline">Finding someone...</h2>
        <p className="searching-subtitle">
          {queueHint ||
            (mode === 'voice'
              ? 'Matching you with a random stranger'
              : 'Matching you for a live text chat')}
        </p>

        {/* Frosted 5-Icon Filter Card */}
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

        {/* Live Continuously Swiping Frosted Card Deck */}
        <div className="card-stack-stage" aria-live="polite" aria-label="Scanning nearby matches">
          <svg className="card-stack-orbit" viewBox="0 0 360 240" aria-hidden="true">
            <ellipse
              cx="180"
              cy="128"
              rx="156"
              ry="46"
              transform="rotate(-11 180 128)"
              fill="none"
              stroke={theme === 'dark' ? 'rgba(37, 211, 102, 0.45)' : 'rgba(167, 243, 208, 0.85)'}
              strokeWidth="1.8"
            />
            <circle cx="38" cy="112" r="3" fill="#FFFBEB" />
            <circle cx="316" cy="86" r="2.5" fill="#D1FAE5" />
          </svg>

          <span className="stack-sparkle stack-sparkle--1" aria-hidden="true">✦</span>
          <span className="stack-sparkle stack-sparkle--2" aria-hidden="true">✦</span>

          {/* Back Deck Card */}
          <div
            key={`back-${backCard.id}`}
            className={`swipe-deck-card swipe-deck-card--back ${isSwipingOut ? 'is-promoting-mid' : ''}`}
          >
            {renderCardFace(backCard)}
          </div>

          {/* Middle Deck Card */}
          <div
            key={`mid-${midCard.id}`}
            className={`swipe-deck-card swipe-deck-card--mid ${isSwipingOut ? 'is-promoting-front' : ''}`}
          >
            {renderCardFace(midCard)}
          </div>

          {/* Front Active Card (Swipes smoothly off right every 2.2s!) */}
          <div
            key={`front-${frontCard.id}`}
            className={`swipe-deck-card swipe-deck-card--front ${isSwipingOut ? 'is-swiping-out' : ''}`}
            data-active-tags={frontCard.tags.join(',')}
          >
            {renderCardFace(frontCard)}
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

        {/* Tip Pill */}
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

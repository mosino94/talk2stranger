import React from 'react';
import { ArrowLeft, Search, SlidersHorizontal } from 'lucide-react';
import type { MatchMode, UserPreferences } from '../types/app';

interface SearchingScreenProps {
  mode: MatchMode;
  prefs: UserPreferences;
  queueHint?: string;
  showDemoFallback?: boolean;
  onInstantDemo?: () => void;
  onCancel: () => void;
  onOpenPrefs: () => void;
}

export const SearchingScreen: React.FC<SearchingScreenProps> = ({
  mode,
  prefs,
  queueHint,
  showDemoFallback = false,
  onInstantDemo,
  onCancel,
  onOpenPrefs,
}) => {
  return (
    <div className="searching-stage" id="searching-screen">
      <div className="searching-top">
        <button
          type="button"
          className="icon-btn"
          aria-label="Back"
          onClick={onCancel}
        >
          <ArrowLeft size={19} />
        </button>

        <button
          type="button"
          className="prefs-chip-btn"
          onClick={onOpenPrefs}
        >
          <SlidersHorizontal size={14} />
          <span>
            {mode === 'voice' ? 'Voice Call' : 'Text Chat'} · {prefs.language}
          </span>
        </button>
      </div>

      <div className="searching-center">
        <div className="radar-wrap" aria-hidden="true">
          <div className="radar-ring radar-ring--3" />
          <div className="radar-ring radar-ring--2" />
          <div className="radar-ring radar-ring--1" />
          <div className="radar-core">
            <Search size={42} strokeWidth={2.2} />
          </div>
        </div>

        <h2 className="searching-title">Searching for a stranger...</h2>
        <p className="searching-sub">
          {queueHint || 'Hang tight! Someone amazing is on the way.'}
        </p>

        {prefs.interests.length > 0 && (
          <div
            className="interest-tags-wrap"
            style={{ justifyContent: 'center', marginTop: '14px' }}
          >
            {prefs.interests.slice(0, 3).map((tag) => (
              <span key={tag} className="interest-chip is-selected">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 26, width: '100%', alignItems: 'center' }}>
          <button
            type="button"
            id="btn-cancel-search"
            className="cancel-search-btn"
            style={{ marginTop: 0 }}
            onClick={onCancel}
          >
            Cancel Search
          </button>

          {showDemoFallback && onInstantDemo && (
            <button
              type="button"
              id="btn-try-demo-match"
              className="btn-green-pill"
              style={{ padding: '10px 22px', fontSize: 13 }}
              onClick={onInstantDemo}
            >
              Solo Testing? Try Instant Demo Partner
            </button>
          )}
        </div>
      </div>

      <div style={{ height: 24 }} />

      {/* Soft Peach Layered Waves (matches pasted_5.png left) */}
      <svg
        className="searching-waves"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="rgba(244, 157, 108, 0.16)"
          d="M0,128 C260,40 520,210 820,120 C1080,45 1290,115 1440,90 L1440,220 L0,220 Z"
        />
        <path
          fill="rgba(244, 157, 108, 0.24)"
          d="M0,160 C310,95 620,215 960,155 C1190,115 1340,155 1440,140 L1440,220 L0,220 Z"
        />
      </svg>
    </div>
  );
};

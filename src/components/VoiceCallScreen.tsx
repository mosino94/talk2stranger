import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Mic,
  MicOff,
  MoreVertical,
  User,
  UserPlus,
  Volume2,
  X,
} from 'lucide-react';
import type { StrangerProfile, ThemeMode } from '../types/app';
import { APP_IMAGES } from '../assets/images';
import { BrandLogo } from './BrandLogo';
import { SmoothVoiceWave } from './SmoothVoiceWave';
import {
  ChatBubbleFilledIcon,
  MicFilledIcon,
  MicOffFilledIcon,
  NextFilledIcon,
  PhoneHangupFilledIcon,
  ReportBubbleFilledIcon,
  ReportFilledIcon,
} from './NativeIcons';

interface VoiceCallScreenProps {
  partner: StrangerProfile;
  theme: ThemeMode;
  callSeconds: number;
  muted: boolean;
  speakerOn: boolean;
  anonymousAvatarMode: boolean;
  friendRequested: boolean;
  onToggleMute: () => void;
  onToggleSpeaker: () => void;
  onEndCall: () => void;
  onNextStranger: () => void;
  onOpenReport: () => void;
  onSwitchToChat: () => void;
  onAddFriend: () => void;
}

function formatDuration(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':');
}

export const VoiceCallScreen: React.FC<VoiceCallScreenProps> = ({
  partner,
  theme,
  callSeconds,
  muted,
  speakerOn,
  anonymousAvatarMode,
  friendRequested,
  onToggleMute,
  onToggleSpeaker,
  onEndCall,
  onNextStranger,
  onOpenReport,
  onSwitchToChat,
  onAddFriend,
}) => {
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <div
      className={`call-stage ${theme === 'dark' ? 'call-stage--dark' : 'call-stage--light'}`}
      id="voice-call-screen"
    >
      {/* Sunset Lake Photography (kept with dark overlay in Dark Mode per pasted_2.png) */}
      <img
        src={APP_IMAGES.lakeLight}
        alt=""
        className="call-backdrop"
      />
      <div className="call-scrim" />

      {/* Top Bar (1:1 match to pasted.png & pasted_2.png) */}
      <header className="call-topbar">
        <button
          type="button"
          className="call-icon-btn"
          aria-label="Open Text Chat while On call"
          title="Open Chat (Stay On call)"
          onClick={onSwitchToChat}
        >
          <ChevronLeft size={20} strokeWidth={2.1} />
        </button>

        <div className="call-brand-center">
          <BrandLogo greenWave />
        </div>

        <button
          type="button"
          id="btn-call-options"
          className="call-icon-btn"
          aria-label="Call options"
          onClick={() => setSheetOpen(true)}
        >
          <MoreVertical size={19} strokeWidth={2} />
        </button>
      </header>

      {/* Center Caller Portrait with Double-Ring Mint Halo + Status + Name + Timer */}
      <section className="call-center">
        <div className={`call-avatar-halo ${muted ? 'is-muted' : ''}`}>
          <div className="call-avatar-inner-ring">
            {anonymousAvatarMode ? (
              <div className="call-avatar-anon">
                <User size={62} strokeWidth={1.6} />
              </div>
            ) : (
              <img
                src={partner.avatar}
                alt={partner.name}
                className="call-avatar-img"
              />
            )}
          </div>
        </div>

        <div className="call-online-status" id="on-call-status-badge">
          <span className="oncall-dot" />
          <span>On call</span>
        </div>

        <h2 className="call-partner-name">
          {anonymousAvatarMode ? partner.anonymousLabel : partner.name}
        </h2>

        <div className="call-country-line">
          <span>{partner.flag}</span>
          <span>{partner.country}</span>
        </div>

        <div className="call-big-timer" id="call-duration-timer">
          {formatDuration(callSeconds)}
        </div>
      </section>

      {/* Bottom Action Controls + Glowing Mint Sine Waveform */}
      <footer className="call-controls-area">
        <div className="call-primary-grid">
          <div className="call-ctrl-item">
            <button
              type="button"
              id="btn-call-mute"
              className={`call-ctrl-circle ${muted ? 'is-active' : ''}`}
              aria-label={muted ? 'Unmute' : 'Mute'}
              onClick={onToggleMute}
            >
              {muted ? <MicOffFilledIcon size={23} /> : <MicFilledIcon size={23} />}
            </button>
            <span>{muted ? 'Muted' : 'Mute'}</span>
          </div>

          <div className="call-ctrl-item">
            <button
              type="button"
              id="btn-call-end"
              className="call-ctrl-circle call-ctrl-circle--end"
              aria-label="End Call"
              onClick={onEndCall}
            >
              <PhoneHangupFilledIcon size={26} />
            </button>
            <span>End Call</span>
          </div>

          <div className="call-ctrl-item">
            <button
              type="button"
              id="btn-call-next"
              className="call-ctrl-circle"
              aria-label="Next Stranger"
              onClick={onNextStranger}
            >
              <NextFilledIcon size={21} />
            </button>
            <span>Next</span>
          </div>

          <div className="call-ctrl-item">
            <button
              type="button"
              id="btn-call-report"
              className="call-ctrl-circle"
              aria-label="Report User"
              onClick={onOpenReport}
            >
              <ReportFilledIcon size={22} />
            </button>
            <span>Report</span>
          </div>
        </div>

        <SmoothVoiceWave muted={muted} />
      </footer>

      {/* Slide-Up Bottom Sheet: Call Options (1:1 match to pasted_2.png & pasted_3.png) */}
      {sheetOpen && (
        <div
          className="sheet-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Call options"
          onClick={() => setSheetOpen(false)}
        >
          <div
            className="call-options-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sheet-grabber" aria-hidden="true" />
            <div className="call-options-header">
              <h3>Call Options</h3>
              <button
                type="button"
                className="popup-close-btn"
                aria-label="Close call options"
                onClick={() => setSheetOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <button
              type="button"
              className="popup-row"
              onClick={onToggleMute}
            >
              <span className="popup-row-left">
                {muted ? <MicOff size={20} strokeWidth={1.9} /> : <Mic size={20} strokeWidth={1.9} />}
                <span>Mute / Unmute</span>
              </span>
              <span className={`toggle-switch ${!muted ? 'is-on' : ''}`} />
            </button>

            <button
              type="button"
              className="popup-row"
              onClick={onToggleSpeaker}
            >
              <span className="popup-row-left">
                <Volume2 size={20} strokeWidth={1.9} />
                <span>Speaker On / Off</span>
              </span>
              <span className={`toggle-switch ${speakerOn ? 'is-on' : ''}`} />
            </button>

            <button
              type="button"
              id="btn-call-to-chat"
              className="popup-row"
              onClick={() => {
                setSheetOpen(false);
                onSwitchToChat();
              }}
            >
              <span className="popup-row-left">
                <ChatBubbleFilledIcon size={20} />
                <span>Switch to Text Chat</span>
              </span>
              <ChevronRight size={18} strokeWidth={1.9} opacity={0.65} />
            </button>

            <button
              type="button"
              className="popup-row"
              onClick={() => {
                onAddFriend();
                setSheetOpen(false);
              }}
            >
              <span className="popup-row-left">
                <UserPlus size={20} strokeWidth={1.9} />
                <span>
                  {friendRequested ? 'Friend Request Sent' : 'Add Friend'}
                </span>
              </span>
              <ChevronRight size={18} strokeWidth={1.9} opacity={0.65} />
            </button>

            <button
              type="button"
              className="popup-row popup-row--danger"
              onClick={() => {
                setSheetOpen(false);
                onOpenReport();
              }}
            >
              <span className="popup-row-left">
                <ReportBubbleFilledIcon size={20} />
                <span>Report User</span>
              </span>
              <ChevronRight size={18} strokeWidth={1.9} opacity={0.75} />
            </button>

            <button
              type="button"
              className="popup-row popup-row--danger"
              onClick={() => {
                setSheetOpen(false);
                onEndCall();
              }}
            >
              <span className="popup-row-left">
                <PhoneHangupFilledIcon size={20} />
                <span>End Call</span>
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

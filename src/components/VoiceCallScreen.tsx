import React, { useState } from 'react';
import {
  AlertOctagon,
  ArrowLeft,
  ChevronRight,
  MessageCircle,
  Mic,
  MicOff,
  MoreVertical,
  PhoneOff,
  ShieldAlert,
  SkipForward,
  User,
  UserPlus,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { StrangerProfile, ThemeMode } from '../types/app';
import { APP_IMAGES } from '../assets/images';
import { BrandLogo } from './BrandLogo';
import { SmoothVoiceWave } from './SmoothVoiceWave';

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
    <div className="call-stage" id="voice-call-screen">
      {/* Sunset / Night Lakeside Backdrop */}
      <img
        src={theme === 'dark' ? APP_IMAGES.lakeDark : APP_IMAGES.lakeLight}
        alt=""
        className="call-backdrop"
      />
      <div className="call-scrim" />

      {/* Top Bar */}
      <header className="call-topbar">
        <button
          type="button"
          className="call-icon-btn"
          aria-label="Minimize to Chat"
          title="Keep On call and open Chat"
          onClick={onSwitchToChat}
        >
          <ArrowLeft size={19} strokeWidth={1.8} />
        </button>

        <div className="call-status-header">
          <div className="oncall-pill" id="on-call-status-badge">
            <span className="oncall-dot" />
            <span>On call</span>
          </div>
          <span className="call-timer-top">
            <BrandLogo greenWave />
          </span>
        </div>

        <button
          type="button"
          id="btn-call-options"
          className="call-icon-btn"
          aria-label="Call options"
          onClick={() => setSheetOpen(true)}
        >
          <MoreVertical size={19} strokeWidth={1.8} />
        </button>
      </header>

      {/* Center Caller Portrait & Connected Info */}
      <section className="call-center">
        <div className={`call-avatar-halo ${muted ? 'is-muted' : ''}`}>
          {anonymousAvatarMode ? (
            <div className="call-avatar-anon">
              <User size={60} strokeWidth={1.4} />
            </div>
          ) : (
            <img
              src={partner.avatar}
              alt={partner.name}
              className="call-avatar-img"
            />
          )}
        </div>

        <span className="call-connected-label">Connected · On call with</span>
        <h2 className="call-partner-name">
          {anonymousAvatarMode ? partner.anonymousLabel : partner.name}
        </h2>

        <div className="call-country-badge">
          <span>{partner.flag}</span>
          <span>{partner.country}</span>
          <span style={{ opacity: 0.55 }}>·</span>
          <span>HD Audio</span>
        </div>

        <div className="call-big-timer" id="call-duration-timer">
          {formatDuration(callSeconds)}
        </div>
      </section>

      {/* Smooth Continuous Glowing Audio Waveform (matches pasted.png & pasted_2.png) */}
      <SmoothVoiceWave muted={muted} />

      {/* Bottom Controls: Quick Pills + 4 Main Circular Buttons (Mute, End, Next, Report) */}
      <footer className="call-controls-area">
        <div className="call-secondary-pills">
          <button
            type="button"
            className={`call-mini-pill ${speakerOn ? 'is-active' : ''}`}
            onClick={onToggleSpeaker}
          >
            {speakerOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span>{speakerOn ? 'Speaker On' : 'Speaker'}</span>
          </button>

          <button
            type="button"
            id="btn-call-to-chat"
            className="call-mini-pill"
            onClick={onSwitchToChat}
          >
            <MessageCircle size={14} />
            <span>Chat</span>
          </button>

          <button
            type="button"
            className={`call-mini-pill ${friendRequested ? 'is-active' : ''}`}
            onClick={onAddFriend}
            disabled={friendRequested}
          >
            <UserPlus size={14} />
            <span>{friendRequested ? 'Request Sent' : 'Add Friend'}</span>
          </button>
        </div>

        <div className="call-primary-grid">
          <div className="call-ctrl-item">
            <button
              type="button"
              id="btn-call-mute"
              className={`call-ctrl-circle ${muted ? 'is-active' : ''}`}
              aria-label={muted ? 'Unmute' : 'Mute'}
              onClick={onToggleMute}
            >
              {muted ? <MicOff size={23} /> : <Mic size={23} />}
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
              <PhoneOff size={24} />
            </button>
            <span>End</span>
          </div>

          <div className="call-ctrl-item">
            <button
              type="button"
              id="btn-call-next"
              className="call-ctrl-circle call-ctrl-circle--next"
              aria-label="Next Stranger"
              onClick={onNextStranger}
            >
              <SkipForward size={23} />
            </button>
            <span>Next</span>
          </div>

          <div className="call-ctrl-item">
            <button
              type="button"
              id="btn-call-report"
              className="call-ctrl-circle call-ctrl-circle--report"
              aria-label="Report User"
              onClick={onOpenReport}
            >
              <AlertOctagon size={23} />
            </button>
            <span>Report</span>
          </div>
        </div>
      </footer>

      {/* Call Options Bottom Sheet (matches pasted.png & pasted_2.png) */}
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
            <div className="sheet-handle" />

            <button
              type="button"
              className="sheet-row"
              onClick={onToggleMute}
            >
              <span className="sheet-row-left">
                {muted ? <MicOff size={20} /> : <Mic size={20} />}
                <span>Mute / Unmute</span>
              </span>
              <span className={`toggle-switch ${!muted ? 'is-on' : ''}`} />
            </button>

            <button
              type="button"
              className="sheet-row"
              onClick={onToggleSpeaker}
            >
              <span className="sheet-row-left">
                <Volume2 size={20} />
                <span>Speaker On / Off</span>
              </span>
              <span className={`toggle-switch ${speakerOn ? 'is-on' : ''}`} />
            </button>

            <button
              type="button"
              className="sheet-row"
              onClick={() => {
                setSheetOpen(false);
                onSwitchToChat();
              }}
            >
              <span className="sheet-row-left">
                <MessageCircle size={20} />
                <span>Open Text Chat (Stay On call)</span>
              </span>
              <ChevronRight size={18} opacity={0.6} />
            </button>

            <button
              type="button"
              className="sheet-row"
              onClick={() => {
                onAddFriend();
                setSheetOpen(false);
              }}
            >
              <span className="sheet-row-left">
                <UserPlus size={20} />
                <span>
                  {friendRequested ? 'Friend Request Sent' : 'Send Friend Request'}
                </span>
              </span>
              <ChevronRight size={18} opacity={0.6} />
            </button>

            <button
              type="button"
              className="sheet-row sheet-row--danger"
              onClick={() => {
                setSheetOpen(false);
                onOpenReport();
              }}
            >
              <span className="sheet-row-left">
                <ShieldAlert size={20} />
                <span>Report User</span>
              </span>
              <ChevronRight size={18} opacity={0.7} />
            </button>

            <button
              type="button"
              className="sheet-row sheet-row--danger"
              onClick={() => {
                setSheetOpen(false);
                onEndCall();
              }}
            >
              <span className="sheet-row-left">
                <PhoneOff size={20} />
                <span>End Call</span>
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

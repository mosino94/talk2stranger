import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  MoreVertical,
  ShieldAlert,
  User,
  UserPlus,
} from 'lucide-react';
import type { StrangerProfile, ThemeMode } from '../types/app';
import { APP_IMAGES } from '../assets/images';
import { BrandLogo } from './BrandLogo';
import { SmoothVoiceWave } from './SmoothVoiceWave';
import {
  MicFilledIcon,
  MicOffFilledIcon,
  NextFilledIcon,
  PhoneHangupFilledIcon,
  ReportFilledIcon,
  SpeakerFilledIcon,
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
      {/* Crisp Unblurred Golden Sunset Lake (Light) / Serene Night Lake (Dark) */}
      <img
        src={theme === 'dark' ? APP_IMAGES.lakeDark : APP_IMAGES.lakeLight}
        alt=""
        className="call-backdrop"
      />
      <div className="call-scrim" />

      {/* Minimal Top Bar matching pasted.png & pasted_2.png */}
      <header className="call-topbar">
        <button
          type="button"
          className="call-icon-btn"
          aria-label="Open Text Chat while On call"
          title="Open Chat (Stay On call)"
          onClick={onSwitchToChat}
        >
          <ChevronLeft size={20} strokeWidth={2.2} />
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

      {/* Pure Editorial Caller Focus (exact pasted.png + pasted_5.png harmony) */}
      <section className="call-center">
        <div className={`call-avatar-halo ${muted ? 'is-muted' : ''}`}>
          {anonymousAvatarMode ? (
            <div className="call-avatar-anon">
              <User size={62} strokeWidth={1.5} />
            </div>
          ) : (
            <img
              src={partner.avatar}
              alt={partner.name}
              className="call-avatar-img"
            />
          )}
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

      {/* Bottom Controls: 4 Filled-Icon Circular Buttons + Luminous Sine Wave */}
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
              <PhoneHangupFilledIcon size={25} />
            </button>
            <span>End</span>
          </div>

          <div className="call-ctrl-item">
            <button
              type="button"
              id="btn-call-next"
              className="call-ctrl-circle"
              aria-label="Next Stranger"
              onClick={onNextStranger}
            >
              <NextFilledIcon size={22} />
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

      {/* Call Options Bottom Sheet (exact match to pasted.png & pasted_2.png) */}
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
                {muted ? <MicOffFilledIcon size={19} /> : <MicFilledIcon size={19} />}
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
                <SpeakerFilledIcon size={19} />
                <span>Speaker On / Off</span>
              </span>
              <span className={`toggle-switch ${speakerOn ? 'is-on' : ''}`} />
            </button>

            <button
              type="button"
              id="btn-call-to-chat"
              className="sheet-row"
              onClick={() => {
                setSheetOpen(false);
                onSwitchToChat();
              }}
            >
              <span className="sheet-row-left">
                <MessageCircle size={19} />
                <span>Open Text Chat (Stay On call)</span>
              </span>
              <ChevronRight size={18} opacity={0.55} />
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
                <UserPlus size={19} />
                <span>
                  {friendRequested ? 'Friend Request Sent' : 'Send Friend Request'}
                </span>
              </span>
              <ChevronRight size={18} opacity={0.55} />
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
                <ShieldAlert size={19} />
                <span>Report User</span>
              </span>
              <ChevronRight size={18} opacity={0.65} />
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
                <PhoneHangupFilledIcon size={19} />
                <span>End Call</span>
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

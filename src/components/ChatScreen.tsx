import React, { useEffect, useRef, useState } from 'react';
import {
  AlertOctagon,
  ArrowLeft,
  CheckCheck,
  Image as ImageIcon,
  Mic,
  MoreVertical,
  Phone,
  Send,
  SkipForward,
  Smile,
  UserPlus,
} from 'lucide-react';
import type { ChatMessage, StrangerProfile, ThemeMode } from '../types/app';
import { APP_IMAGES } from '../assets/images';
import { ICEBREAKERS } from '../data/mockData';

interface ChatScreenProps {
  partner: StrangerProfile;
  theme: ThemeMode;
  messages: ChatMessage[];
  isPartnerTyping: boolean;
  isOnCallInBackground: boolean;
  callSeconds: number;
  friendRequested: boolean;
  onBack: () => void;
  onSendMessage: (text: string) => void;
  onTypingChange?: (typing: boolean) => void;
  onSendDemoPhoto: () => void;
  onStartVoiceCall: () => void;
  onReturnToCall: () => void;
  onNextStranger: () => void;
  onOpenReport: () => void;
  onAddFriend: () => void;
}

const QUICK_EMOJIS = ['👋', '😊', '😂', '🔥', '❤️', '🎧', '✨', '🌍', '👍'];

function formatMiniTimer(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ChatScreen: React.FC<ChatScreenProps> = ({
  partner,
  theme,
  messages,
  isPartnerTyping,
  isOnCallInBackground,
  callSeconds,
  friendRequested,
  onBack,
  onSendMessage,
  onTypingChange,
  onSendDemoPhoto,
  onStartVoiceCall,
  onReturnToCall,
  onNextStranger,
  onOpenReport,
  onAddFriend,
}) => {
  const [draft, setDraft] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const typingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isPartnerTyping]);

  const handleInputChange = (val: string) => {
    setDraft(val);
    if (!onTypingChange) return;
    onTypingChange(val.trim().length > 0);
    if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current);
    typingTimerRef.current = window.setTimeout(() => {
      onTypingChange(false);
    }, 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    onTypingChange?.(false);
    onSendMessage(cleaned);
    setDraft('');
    setShowEmoji(false);
  };

  return (
    <div className="chat-stage" id="chat-screen">
      {/* Sunset / Night Lakeside Wallpaper */}
      <img
        src={theme === 'dark' ? APP_IMAGES.lakeDark : APP_IMAGES.lakeLight}
        alt=""
        className="chat-wallpaper"
      />

      {/* WhatsApp-Style Top Header */}
      <header className="chat-header">
        <div className="chat-header-left">
          <button
            type="button"
            className="icon-btn"
            aria-label="Back"
            onClick={onBack}
          >
            <ArrowLeft size={18} />
          </button>

          <img
            src={partner.avatar}
            alt={partner.name}
            className="chat-header-avatar"
          />

          <div className="chat-header-info">
            <div className="chat-header-name">
              <span>{partner.name}</span>
              <span style={{ fontSize: 13 }}>{partner.flag}</span>
            </div>
            <div className="chat-header-status">
              <span className="online-dot" style={{ width: 7, height: 7 }} />
              <span>{isOnCallInBackground ? 'On call' : 'Online'}</span>
            </div>
          </div>
        </div>

        <div className="chat-header-actions">
          <button
            type="button"
            id="btn-chat-next"
            className="next-pill-btn"
            onClick={onNextStranger}
          >
            <SkipForward size={14} />
            <span>Next</span>
          </button>

          <button
            type="button"
            id="btn-chat-start-call"
            className="icon-btn"
            aria-label="Voice Call"
            title={isOnCallInBackground ? 'Return to Voice Call' : 'Start Voice Call'}
            onClick={isOnCallInBackground ? onReturnToCall : onStartVoiceCall}
          >
            <Phone size={17} />
          </button>

          <div style={{ position: 'relative' }}>
            <button
              type="button"
              className="icon-btn"
              aria-label="Chat options"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <MoreVertical size={17} />
            </button>

            {menuOpen && (
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 44,
                  width: 196,
                  background: 'var(--bg-card-solid)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 16,
                  boxShadow: 'var(--shadow-card)',
                  overflow: 'hidden',
                  zIndex: 20,
                }}
              >
                <button
                  type="button"
                  className="settings-row"
                  onClick={() => {
                    onAddFriend();
                    setMenuOpen(false);
                  }}
                >
                  <span className="settings-row-left" style={{ fontSize: 13.5 }}>
                    <UserPlus size={16} />
                    <span>{friendRequested ? 'Request Sent' : 'Add Friend'}</span>
                  </span>
                </button>
                <button
                  type="button"
                  className="settings-row settings-row--danger"
                  onClick={() => {
                    onOpenReport();
                    setMenuOpen(false);
                  }}
                >
                  <span className="settings-row-left" style={{ fontSize: 13.5 }}>
                    <AlertOctagon size={16} />
                    <span>Report User</span>
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Live "On call" Banner when call is running while chatting */}
      {isOnCallInBackground && (
        <button
          type="button"
          className="ongoing-call-banner"
          id="banner-return-to-call"
          onClick={onReturnToCall}
        >
          <span className="ongoing-call-left">
            <span className="oncall-dot" />
            <span>On call · {formatMiniTimer(callSeconds)}</span>
          </span>
          <span style={{ fontSize: 12, opacity: 0.92 }}>Tap to return</span>
        </button>
      )}

      {/* Messages Feed */}
      <div className="chat-messages">
        <div className="chat-system-pill">
          Connected with {partner.name} ({partner.country}) · End-to-end ephemeral chat
        </div>

        {messages.map((msg) => {
          if (msg.sender === 'system') {
            return (
              <div key={msg.id} className="chat-system-pill">
                {msg.text}
              </div>
            );
          }

          const isMe = msg.sender === 'me';
          return (
            <div
              key={msg.id}
              className={`msg-row ${isMe ? 'msg-row--out' : 'msg-row--in'}`}
            >
              <div className="msg-bubble">
                {msg.imageUrl && (
                  <img
                    src={msg.imageUrl}
                    alt="Shared moment"
                    className="msg-photo"
                  />
                )}
                {msg.text && <div>{msg.text}</div>}
                <div className="msg-meta">
                  <span>{msg.time}</span>
                  {isMe && (
                    <span className="msg-ticks" aria-label="Read">
                      <CheckCheck size={14} />
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {isPartnerTyping && (
          <div className="typing-row">
            <span className="typing-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>{partner.name} is typing</span>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Quick Conversation Icebreakers */}
      <div className="icebreaker-bar" aria-label="Conversation starters">
        {ICEBREAKERS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            className="icebreaker-chip"
            onClick={() => onSendMessage(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Message Composer */}
      <div className="chat-composer-wrap">
        {showEmoji && (
          <div className="emoji-tray">
            {QUICK_EMOJIS.map((em) => (
              <button
                key={em}
                type="button"
                className="emoji-btn"
                onClick={() => setDraft((prev) => `${prev}${em}`)}
              >
                {em}
              </button>
            ))}
          </div>
        )}

        <form className="chat-composer" onSubmit={handleSubmit}>
          <button
            type="button"
            className="composer-icon-btn"
            aria-label="Emoji"
            onClick={() => setShowEmoji((v) => !v)}
          >
            <Smile size={20} />
          </button>

          <input
            type="text"
            id="input-chat-message"
            placeholder="Type a message..."
            value={draft}
            onChange={(e) => handleInputChange(e.target.value)}
          />

          <button
            type="button"
            className="composer-icon-btn"
            aria-label="Share photo"
            title="Share photo preview"
            onClick={onSendDemoPhoto}
          >
            <ImageIcon size={19} />
          </button>

          {draft.trim() ? (
            <button
              type="submit"
              id="btn-send-message"
              className="send-circle-btn"
              aria-label="Send message"
            >
              <Send size={17} />
            </button>
          ) : (
            <button
              type="button"
              className="send-circle-btn"
              aria-label="Start Voice Call"
              title="Switch to Voice Call"
              onClick={onStartVoiceCall}
            >
              <Mic size={18} />
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

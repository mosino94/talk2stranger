import React, { useState } from 'react';
import { Clock } from 'lucide-react';
import type { HistoryItem, StrangerProfile } from '../types/app';
import { ChatBubbleFilledIcon, PhoneFilledIcon } from './NativeIcons';

interface HistoryViewProps {
  history: HistoryItem[];
  onCallUser: (user: StrangerProfile) => void;
  onChatUser: (user: StrangerProfile) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  history,
  onCallUser,
  onChatUser,
}) => {
  const [filter, setFilter] = useState<'all' | 'call' | 'chat'>('all');

  const items =
    filter === 'all' ? history : history.filter((item) => item.type === filter);

  return (
    <>
      <header className="panel-header">
        <div className="panel-header-left">
          <Clock size={21} strokeWidth={1.9} />
          <h2 className="panel-title">Call &amp; Chat History</h2>
        </div>
      </header>

      <div className="underline-tabs" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
        <button
          type="button"
          className={`underline-tab ${filter === 'all' ? 'is-active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          type="button"
          className={`underline-tab ${filter === 'call' ? 'is-active' : ''}`}
          onClick={() => setFilter('call')}
        >
          Calls
        </button>
        <button
          type="button"
          className={`underline-tab ${filter === 'chat' ? 'is-active' : ''}`}
          onClick={() => setFilter('chat')}
        >
          Chats
        </button>
      </div>

      <div className="panel-scroll panel-scroll--seamless">
        {items.map((item) => (
          <div key={item.id} className="person-row-flat">
            <button
              type="button"
              className="person-main"
              onClick={() =>
                item.type === 'call'
                  ? onCallUser(item.user)
                  : onChatUser(item.user)
              }
            >
              <div className="avatar-wrap">
                <img
                  src={item.user.avatar}
                  alt={item.user.name}
                  className="avatar-img"
                />
              </div>
              <div className="person-meta">
                <div className="person-name">
                  <span>{item.user.name}</span>
                </div>
                <div className="person-sub">
                  <span>
                    {item.summary} · {item.duration}
                  </span>
                </div>
              </div>
            </button>

            <div className="person-actions" style={{ gap: 8 }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {item.dateLabel}
              </span>
              {item.type === 'call' ? (
                <button
                  type="button"
                  className="flat-call-icon"
                  aria-label={`Redial ${item.user.name}`}
                  onClick={() => onCallUser(item.user)}
                >
                  <PhoneFilledIcon size={17} />
                </button>
              ) : (
                <button
                  type="button"
                  className="flat-chat-icon"
                  aria-label={`Open chat with ${item.user.name}`}
                  onClick={() => onChatUser(item.user)}
                >
                  <ChatBubbleFilledIcon size={18} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

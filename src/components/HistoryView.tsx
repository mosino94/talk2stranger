import React, { useState } from 'react';
import { Clock, MessageCircle, Phone } from 'lucide-react';
import type { HistoryItem, StrangerProfile } from '../types/app';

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
          <Clock size={22} />
          <h2 className="panel-title">Call &amp; Chat History</h2>
        </div>
      </header>

      <div className="pill-tabs" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
        <button
          type="button"
          className={`pill-tab ${filter === 'all' ? 'is-active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          type="button"
          className={`pill-tab ${filter === 'call' ? 'is-active' : ''}`}
          onClick={() => setFilter('call')}
        >
          Calls
        </button>
        <button
          type="button"
          className={`pill-tab ${filter === 'chat' ? 'is-active' : ''}`}
          onClick={() => setFilter('chat')}
        >
          Chats
        </button>
      </div>

      <div className="panel-scroll">
        {items.map((item) => (
          <div key={item.id} className="person-card">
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
                  <span style={{ fontSize: 13 }}>{item.user.flag}</span>
                </div>
                <div className="person-sub">
                  <span>
                    {item.summary} · {item.duration}
                  </span>
                </div>
              </div>
            </button>

            <div className="person-actions" style={{ gap: 10 }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {item.dateLabel}
              </span>
              {item.type === 'call' ? (
                <button
                  type="button"
                  className="quick-action-btn"
                  aria-label={`Redial ${item.user.name}`}
                  onClick={() => onCallUser(item.user)}
                >
                  <Phone size={15} />
                </button>
              ) : (
                <button
                  type="button"
                  className="quick-action-btn quick-action-btn--green"
                  aria-label={`Open chat with ${item.user.name}`}
                  onClick={() => onChatUser(item.user)}
                >
                  <MessageCircle size={15} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

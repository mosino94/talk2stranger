import React, { useState } from 'react';
import { Clock, MoreVertical } from 'lucide-react';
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
  const [filter, setFilter] = useState<'call' | 'chat'>('call');

  const items = history.filter((item) => item.type === filter);

  return (
    <>
      <header className="panel-header">
        <div className="panel-header-left">
          <Clock size={21} strokeWidth={1.9} />
          <h2 className="panel-title">Call &amp; Chat History</h2>
        </div>
        <span className="panel-bare-icon" aria-hidden="true">
          <MoreVertical size={18} strokeWidth={2} />
        </span>
      </header>

      <div className="underline-tabs" style={{ gridTemplateColumns: '1fr 1fr' }}>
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

      <div className="panel-scroll panel-scroll--cards">
        {items.length === 0 ? (
          <div className="chat-system-pill">No {filter === 'call' ? 'calls' : 'chats'} yet</div>
        ) : (
          items.map((item) => (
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
                  </div>
                  <div className="person-sub">
                    <span>
                      {item.summary} · {item.duration}
                    </span>
                  </div>
                </div>
              </button>

              <div className="person-actions" style={{ gap: 10 }}>
                <span className="history-date-label">{item.dateLabel}</span>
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
          ))
        )}
      </div>
    </>
  );
};

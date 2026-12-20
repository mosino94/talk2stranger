import React, { useState } from 'react';
import {
  Bell,
  MessageCircle,
  Phone,
  Plus,
  Search,
  Users,
} from 'lucide-react';
import type { FriendRequestItem, StrangerProfile } from '../types/app';

interface FriendsViewProps {
  friends: StrangerProfile[];
  requests: FriendRequestItem[];
  activePartnerId?: string;
  onCallFriend: (friend: StrangerProfile) => void;
  onChatFriend: (friend: StrangerProfile) => void;
  onAcceptRequest: (reqId: string) => void;
  onDeclineRequest: (reqId: string) => void;
  onCancelSentRequest: (reqId: string) => void;
  onQuickMatch: () => void;
}

export const FriendsView: React.FC<FriendsViewProps> = ({
  friends,
  requests,
  activePartnerId,
  onCallFriend,
  onChatFriend,
  onAcceptRequest,
  onDeclineRequest,
  onCancelSentRequest,
  onQuickMatch,
}) => {
  const [section, setSection] = useState<'friends' | 'requests'>('friends');
  const [reqSubTab, setReqSubTab] = useState<'received' | 'sent'>('received');
  const [query, setQuery] = useState('');

  const received = requests.filter((r) => r.direction === 'received');
  const sent = requests.filter((r) => r.direction === 'sent');

  const filteredFriends = friends.filter((f) =>
    f.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      <header className="panel-header">
        <div className="panel-header-left">
          <Users size={22} />
          <h2 className="panel-title">
            {section === 'friends' ? 'My Friends' : 'Friend Requests'}
          </h2>
        </div>

        <button
          type="button"
          className="icon-btn"
          title={section === 'friends' ? 'Find New Stranger' : 'Back to Friends'}
          onClick={
            section === 'friends'
              ? onQuickMatch
              : () => setSection('friends')
          }
        >
          {section === 'friends' ? <Plus size={19} /> : <Bell size={18} />}
        </button>
      </header>

      <div className="underline-tabs">
        <button
          type="button"
          className={`underline-tab ${section === 'friends' ? 'is-active' : ''}`}
          onClick={() => setSection('friends')}
        >
          Friends ({friends.length})
        </button>
        <button
          type="button"
          id="tab-friend-requests"
          className={`underline-tab ${section === 'requests' ? 'is-active' : ''}`}
          onClick={() => setSection('requests')}
        >
          Requests ({received.length + sent.length})
        </button>
      </div>

      {section === 'friends' ? (
        <>
          <div className="search-box">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search friends..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="panel-scroll">
            {filteredFriends.map((friend) => (
              <div
                key={friend.id}
                className={`person-card ${
                  activePartnerId === friend.id ? 'is-selected' : ''
                }`}
              >
                <button
                  type="button"
                  className="person-main"
                  onClick={() => onChatFriend(friend)}
                >
                  <div className="avatar-wrap">
                    <img
                      src={friend.avatar}
                      alt={friend.name}
                      className="avatar-img"
                    />
                    {friend.online && <span className="avatar-status-dot" />}
                  </div>
                  <div className="person-meta">
                    <div className="person-name">
                      <span>{friend.name}</span>
                      <span style={{ fontSize: 13 }}>{friend.flag}</span>
                    </div>
                    <div
                      className={`person-sub ${friend.online ? 'is-online' : ''}`}
                    >
                      {friend.online ? (
                        <>
                          <span
                            className="online-dot"
                            style={{ width: 6, height: 6 }}
                          />
                          <span>Online</span>
                        </>
                      ) : (
                        <span>{friend.lastSeen || 'Offline'}</span>
                      )}
                    </div>
                  </div>
                </button>

                <div className="person-actions">
                  <button
                    type="button"
                    className="quick-action-btn"
                    aria-label={`Voice call ${friend.name}`}
                    title="Voice Call"
                    onClick={() => onCallFriend(friend)}
                  >
                    <Phone size={16} />
                  </button>
                  <button
                    type="button"
                    className="quick-action-btn quick-action-btn--green"
                    aria-label={`Chat with ${friend.name}`}
                    title="Open Chat"
                    onClick={() => onChatFriend(friend)}
                  >
                    <MessageCircle size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="pill-tabs">
            <button
              type="button"
              className={`pill-tab ${reqSubTab === 'received' ? 'is-active' : ''}`}
              onClick={() => setReqSubTab('received')}
            >
              Received ({received.length})
            </button>
            <button
              type="button"
              className={`pill-tab ${reqSubTab === 'sent' ? 'is-active' : ''}`}
              onClick={() => setReqSubTab('sent')}
            >
              Sent ({sent.length})
            </button>
          </div>

          <div className="panel-scroll">
            {reqSubTab === 'received' ? (
              received.length === 0 ? (
                <div className="chat-system-pill">No pending friend requests</div>
              ) : (
                received.map((req) => (
                  <div key={req.id} className="request-card">
                    <div className="person-main">
                      <div className="avatar-wrap">
                        <img
                          src={req.user.avatar}
                          alt={req.user.name}
                          className="avatar-img"
                        />
                      </div>
                      <div className="person-meta">
                        <div className="person-name">
                          <span>{req.user.name}</span>
                          <span style={{ fontSize: 13 }}>{req.user.flag}</span>
                        </div>
                        <div className="person-sub">
                          Sent you a friend request · {req.timeAgo}
                        </div>
                      </div>
                    </div>

                    <div className="request-actions">
                      <button
                        type="button"
                        className="btn-green-pill"
                        onClick={() => onAcceptRequest(req.id)}
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        className="btn-outline-pill"
                        onClick={() => onDeclineRequest(req.id)}
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))
              )
            ) : sent.length === 0 ? (
              <div className="chat-system-pill">No sent requests</div>
            ) : (
              sent.map((req) => (
                <div key={req.id} className="request-card">
                  <div className="person-main">
                    <div className="avatar-wrap">
                      <img
                        src={req.user.avatar}
                        alt={req.user.name}
                        className="avatar-img"
                      />
                    </div>
                    <div className="person-meta">
                      <div className="person-name">
                        <span>{req.user.name}</span>
                        <span style={{ fontSize: 13 }}>{req.user.flag}</span>
                      </div>
                      <div className="person-sub">
                        You sent a request · {req.timeAgo}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="btn-outline-pill"
                      onClick={() => onCancelSentRequest(req.id)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </>
  );
};

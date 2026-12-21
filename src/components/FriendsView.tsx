import React, { useState } from 'react';
import { Bell, Phone, Plus, Search, Users } from 'lucide-react';
import type { FriendRequestItem, StrangerProfile } from '../types/app';
import { ChatBubbleFilledIcon, PhoneFilledIcon } from './NativeIcons';

interface FriendsViewProps {
  friends: StrangerProfile[];
  requests: FriendRequestItem[];
  activePartnerId?: string;
  onCallFriend: (friend: StrangerProfile) => void;
  onChatFriend: (friend: StrangerProfile) => void;
  onAcceptRequest: (reqId: string) => void;
  onDeclineRequest: (reqId: string) => void;
  onCancelSentRequest: (reqId: string) => void;
  onQuickMatch: (mode?: 'voice' | 'chat') => void;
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
          <Users size={21} strokeWidth={1.9} />
          <h2 className="panel-title">
            {section === 'friends' ? 'My Friends' : 'Friend Requests'}
          </h2>
        </div>

        <button
          type="button"
          className="panel-bare-icon"
          title={section === 'friends' ? 'Find Random Stranger' : 'Back to Friends'}
          aria-label={section === 'friends' ? 'Find Random Stranger' : 'Back to Friends'}
          onClick={
            section === 'friends'
              ? () => onQuickMatch('voice')
              : () => setSection('friends')
          }
        >
          {section === 'friends' ? <Plus size={22} /> : <Bell size={19} />}
        </button>
      </header>

      <div className="underline-tabs">
        <button
          type="button"
          className={`underline-tab ${section === 'friends' ? 'is-active' : ''}`}
          onClick={() => setSection('friends')}
        >
          Friends
        </button>
        <button
          type="button"
          id="tab-friend-requests"
          className={`underline-tab ${section === 'requests' ? 'is-active' : ''}`}
          onClick={() => setSection('requests')}
        >
          Requests (Sent)
        </button>
      </div>

      {section === 'friends' ? (
        <>
          <div className="search-box">
            <Search size={15} />
            <input
              type="text"
              placeholder="Search friends..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="panel-scroll panel-scroll--cards">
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
                    className="flat-call-icon"
                    aria-label={`Voice call ${friend.name}`}
                    title="Voice Call"
                    onClick={() => onCallFriend(friend)}
                  >
                    <PhoneFilledIcon size={17} />
                  </button>
                  <button
                    type="button"
                    className="flat-chat-icon"
                    aria-label={`Chat with ${friend.name}`}
                    title="Open Chat"
                    onClick={() => onChatFriend(friend)}
                  >
                    <ChatBubbleFilledIcon size={19} />
                  </button>
                </div>
              </div>
            ))}

            {/* Quick Random Stranger Launcher Card */}
            <div className="quick-match-strip">
              <button
                type="button"
                id="btn-home-random-call"
                className="btn-green-pill quick-match-btn"
                onClick={() => onQuickMatch('voice')}
              >
                <Phone size={15} />
                <span>Random Call</span>
              </button>
              <button
                type="button"
                id="btn-home-random-chat"
                className="btn-outline-pill quick-match-btn"
                onClick={() => onQuickMatch('chat')}
              >
                <ChatBubbleFilledIcon size={15} />
                <span>Random Chat</span>
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="underline-tabs underline-tabs--sub">
            <button
              type="button"
              className={`underline-tab ${reqSubTab === 'received' ? 'is-active' : ''}`}
              onClick={() => setReqSubTab('received')}
            >
              Received ({received.length})
            </button>
            <button
              type="button"
              className={`underline-tab ${reqSubTab === 'sent' ? 'is-active' : ''}`}
              onClick={() => setReqSubTab('sent')}
            >
              Sent ({sent.length})
            </button>
          </div>

          <div className="panel-scroll panel-scroll--cards">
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
                      </div>
                      <div className="person-sub">
                        Request sent · {req.timeAgo}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="btn-outline-pill"
                      onClick={() => onCancelSentRequest(req.id)}
                    >
                      Cancel Request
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

import React, { useEffect, useRef, useState } from 'react';
import {
  Clock,
  Home,
  MessageCircle,
  Moon,
  Phone,
  Search,
  Settings,
  SlidersHorizontal,
  Sun,
  Users,
} from 'lucide-react';
import type {
  AppView,
  ChatMessage,
  FriendRequestItem,
  HistoryItem,
  MainTab,
  MatchMode,
  SessionState,
  StrangerProfile,
  ThemeMode,
  UserPreferences,
} from './types/app';
import {
  INITIAL_FRIENDS,
  INITIAL_HISTORY,
  INITIAL_MESSAGES,
  INITIAL_REQUESTS,
  INTERNATIONAL_STRANGERS,
  SIMULATED_REPLIES,
} from './data/mockData';
import type { InfoPageSlug } from './data/sitePages';
import { APP_IMAGES } from './assets/images';
import { usePwaInstall } from './hooks/usePwaInstall';
import {
  RealtimeClient,
  type RemotePeerProfile,
  type ServerEvent,
} from './services/realtimeClient';
import { VoiceCallEngine } from './services/webrtc';
import { BrandLogo } from './components/BrandLogo';
import { LandingPage } from './components/LandingPage';
import { InfoPageView, LandingMenuDrawer } from './components/InfoPages';
import { SearchingScreen } from './components/SearchingScreen';
import { VoiceCallScreen } from './components/VoiceCallScreen';
import { ChatScreen } from './components/ChatScreen';
import { FriendsView } from './components/FriendsView';
import { HistoryView } from './components/HistoryView';
import { SettingsView } from './components/SettingsView';
import {
  InstallModal,
  PreferencesModal,
  ReportModal,
  RulesModal,
} from './components/Modals';

function getCurrentTimeLabel(): string {
  return new Date().toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}

function mapRemotePeerToProfile(peer: RemotePeerProfile): StrangerProfile {
  const avatarMap = {
    avatar1: APP_IMAGES.avatar1,
    avatar2: APP_IMAGES.avatar2,
    avatar3: APP_IMAGES.avatar3,
    avatar4: APP_IMAGES.avatar4,
  };
  return {
    id: peer.id,
    name: peer.name,
    anonymousLabel: 'Stranger',
    country: peer.country,
    flag: peer.flag,
    avatar: avatarMap[peer.avatarKey] || APP_IMAGES.avatar1,
    online: true,
    interests: peer.interests,
    trustScore: peer.trustScore,
  };
}

const BotanicalLeafSvg = ({ className }: { className: string }) => (
  <svg
    className={`botanical-accent ${className}`}
    viewBox="0 0 120 120"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M110 112 C86 88, 66 58, 42 14"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M84 82 C60 80, 44 68, 36 52 C56 50, 74 62, 84 82 Z"
      fill="currentColor"
    />
    <path
      d="M66 56 C44 50, 30 36, 26 20 C44 22, 60 36, 66 56 Z"
      fill="currentColor"
    />
    <path
      d="M90 66 C92 44, 102 28, 114 20 C114 40, 104 56, 90 66 Z"
      fill="currentColor"
    />
  </svg>
);

export const App: React.FC = () => {
  const pwa = usePwaInstall();

  const [view, setView] = useState<AppView>('landing');
  const [infoSlug, setInfoSlug] = useState<InfoPageSlug>('blog');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [theme, setTheme] = useState<ThemeMode>('light');
  const [mainTab, setMainTab] = useState<MainTab>('home');
  const [chatSearch, setChatSearch] = useState('');

  // Landing consent & mode
  const [selectedMode, setSelectedMode] = useState<MatchMode>('voice');
  const [is18Plus, setIs18Plus] = useState(true);
  const [agreedRules, setAgreedRules] = useState(true);
  const [onlineCount, setOnlineCount] = useState(1235);
  const [wsConnected, setWsConnected] = useState(false);

  // Active call/chat session state (Live roomId when matched via real backend, null when demo/friend)
  const [sessionState, setSessionState] = useState<SessionState>('idle');
  const [liveRoomId, setLiveRoomId] = useState<string | null>(null);
  const [queueHint, setQueueHint] = useState<string | undefined>(undefined);
  const [showDemoFallback, setShowDemoFallback] = useState(false);
  const [strangerIdx, setStrangerIdx] = useState(0);
  const [activePartner, setActivePartner] = useState<StrangerProfile>(
    INTERNATIONAL_STRANGERS[0]
  );
  const [callSeconds, setCallSeconds] = useState(0);
  const [callLiveInBackground, setCallLiveInBackground] = useState(false);
  const [muted, setMuted] = useState(false);
  const [speakerOn, setSpeakerOn] = useState(false);
  const [friendRequested, setFriendRequested] = useState(false);

  // Messages & typing
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [isPartnerTyping, setIsPartnerTyping] = useState(false);
  const replyCounter = useRef(0);

  // Friends, Requests, History, Preferences
  const [friends, setFriends] = useState<StrangerProfile[]>(INITIAL_FRIENDS);
  const [requests, setRequests] = useState<FriendRequestItem[]>(INITIAL_REQUESTS);
  const [history, setHistory] = useState<HistoryItem[]>(INITIAL_HISTORY);
  const [blockedCount, setBlockedCount] = useState(0);
  const [prefs, setPrefs] = useState<UserPreferences>({
    language: 'Global (English)',
    region: 'Worldwide',
    interests: ['Music', 'Travel'],
    hideIpRelay: true,
    profanityFilter: true,
    notifications: true,
    anonymousAvatarMode: false,
  });

  // Modals & Toast
  const [showReport, setShowReport] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [showInstall, setShowInstall] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const clientRef = useRef<RealtimeClient | null>(null);
  const voiceRef = useRef<VoiceCallEngine | null>(null);
  const liveRoomRef = useRef<string | null>(null);
  const prefsRef = useRef(prefs);
  const demoFallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    liveRoomRef.current = liveRoomId;
  }, [liveRoomId]);

  useEffect(() => {
    prefsRef.current = prefs;
  }, [prefs]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Hidden dynamic SEO metadata per page (invisible to normal users)
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    const titles: Record<string, [string, string]> = {
      landing: [
        'Talk2Stranger — Meet a Stranger Anytime | Voice Call & Text Chat',
        'Meet a stranger anytime with crystal-clear anonymous voice calls and instant real-time text chat worldwide.',
      ],
      blog: [
        'Blog & Updates — Talk2Stranger',
        'Latest Talk2Stranger releases, voice call improvements, safety guides, and global conversation tips.',
      ],
      'how-it-works': [
        'Features & How It Works — Talk2Stranger',
        'Discover HD voice calls, ephemeral real-time text chat, interest matching, and one-click global connections.',
      ],
      safety: [
        'Safety Center & Community Guidelines — Talk2Stranger',
        'Learn how Talk2Stranger keeps conversations safe with 18+ standards, moderation, and privacy controls.',
      ],
      faq: [
        'Help & FAQ — Talk2Stranger',
        'Frequently asked questions about free voice calls, anonymity, privacy relay, and installing Talk2Stranger.',
      ],
      about: [
        'About Us — Talk2Stranger',
        'Learn about Talk2Stranger and our mission to build calm, private global voice and text conversations.',
      ],
      terms: [
        'Terms of Service — Talk2Stranger',
        'Talk2Stranger Terms of Service and community usage agreement.',
      ],
      privacy: [
        'Privacy Policy — Talk2Stranger',
        'Read how Talk2Stranger protects your privacy with encrypted audio and ephemeral messaging.',
      ],
      contact: [
        'Contact & Support — Talk2Stranger',
        'Reach the Talk2Stranger support and safety team.',
      ],
    };

    const key = view === 'info' ? infoSlug : 'landing';
    const [title, desc] = titles[key] || titles.landing;
    document.title = title;
    if (metaDesc) metaDesc.setAttribute('content', desc);
  }, [view, infoSlug]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const clearFallbackTimer = () => {
    if (demoFallbackTimerRef.current) {
      window.clearTimeout(demoFallbackTimerRef.current);
      demoFallbackTimerRef.current = null;
    }
  };

  // Connect real WebSocket Signaling & WebRTC Voice Engine
  useEffect(() => {
    const voiceEngine = new VoiceCallEngine({
      onSendOffer: (sdp) => {
        if (liveRoomRef.current) {
          clientRef.current?.send({
            type: 'rtc_offer',
            roomId: liveRoomRef.current,
            sdp,
          });
        }
      },
      onSendAnswer: (sdp) => {
        if (liveRoomRef.current) {
          clientRef.current?.send({
            type: 'rtc_answer',
            roomId: liveRoomRef.current,
            sdp,
          });
        }
      },
      onSendIce: (candidate) => {
        if (liveRoomRef.current) {
          clientRef.current?.send({
            type: 'rtc_ice',
            roomId: liveRoomRef.current,
            candidate,
          });
        }
      },
      onConnectionStateChange: (rtcState) => {
        if (rtcState === 'connected') {
          showToast('HD Opus voice connected');
        } else if (rtcState === 'disconnected') {
          showToast('Reconnecting audio...');
        }
      },
      onNotice: (notice) => showToast(notice),
    });
    voiceRef.current = voiceEngine;

    const handleServerEvent = (ev: ServerEvent) => {
      switch (ev.type) {
        case 'welcome':
          setOnlineCount(Math.max(1200, 1230 + ev.onlineCount));
          break;
        case 'presence':
          setOnlineCount(Math.max(1200, 1230 + ev.onlineCount));
          break;
        case 'queue_joined':
          setQueueHint(
            ev.queueCount > 1
              ? 'Matching you with the best compatible partner...'
              : 'Waiting in live matching queue for another stranger...'
          );
          break;
        case 'match_found': {
          clearFallbackTimer();
          setShowDemoFallback(false);
          setQueueHint(undefined);
          setLiveRoomId(ev.roomId);
          liveRoomRef.current = ev.roomId;

          const partnerProfile = mapRemotePeerToProfile(ev.partner);
          setActivePartner(partnerProfile);
          setCallSeconds(0);
          setMuted(false);
          setFriendRequested(false);
          setIsPartnerTyping(false);

          const sharedNote =
            ev.sharedInterests.length > 0
              ? `Shared interests: ${ev.sharedInterests.join(', ')}`
              : `Connected live with ${partnerProfile.name} (${partnerProfile.country})`;

          setMessages([
            {
              id: `sys-${Date.now()}`,
              sender: 'system',
              text: sharedNote,
              time: getCurrentTimeLabel(),
            },
          ]);

          if (ev.mode === 'voice') {
            setSessionState('on_call');
            setCallLiveInBackground(true);
            void voiceEngine.start({
              role: ev.role,
              iceServers: ev.iceServers,
              hasTurn: ev.hasTurn,
              hideIpRelay: prefsRef.current.hideIpRelay,
            });
          } else {
            setCallLiveInBackground(false);
            setSessionState('chatting');
          }
          break;
        }
        case 'rtc_offer':
          if (ev.roomId === liveRoomRef.current) {
            void voiceEngine.handleRemoteOffer(ev.sdp);
          }
          break;
        case 'rtc_answer':
          if (ev.roomId === liveRoomRef.current) {
            void voiceEngine.handleRemoteAnswer(ev.sdp);
          }
          break;
        case 'rtc_ice':
          if (ev.roomId === liveRoomRef.current) {
            void voiceEngine.handleRemoteIce(ev.candidate);
          }
          break;
        case 'chat_ack':
          if (ev.roomId === liveRoomRef.current) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === ev.clientMsgId
                  ? {
                      ...m,
                      id: ev.serverMsgId,
                      text: ev.sanitizedText ?? m.text,
                      time: ev.time,
                      status: 'delivered',
                    }
                  : m
              )
            );
          }
          break;
        case 'chat_message':
          if (ev.roomId === liveRoomRef.current) {
            setIsPartnerTyping(false);
            setMessages((prev) => [
              ...prev,
              {
                id: ev.messageId,
                sender: 'stranger',
                text: ev.text,
                imageUrl: ev.imageUrl,
                time: ev.time,
              },
            ]);
            clientRef.current?.send({
              type: 'chat_read',
              roomId: ev.roomId,
              messageId: ev.messageId,
            });
          }
          break;
        case 'chat_read':
          if (ev.roomId === liveRoomRef.current) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === ev.messageId ? { ...m, status: 'read' } : m
              )
            );
          }
          break;
        case 'typing':
          if (ev.roomId === liveRoomRef.current) {
            setIsPartnerTyping(ev.isTyping);
          }
          break;
        case 'call_upgrade':
          if (ev.roomId === liveRoomRef.current && ev.action === 'request') {
            showToast('Partner switched to Voice Call — joining live audio!');
            setCallLiveInBackground(true);
            setSessionState('on_call');
          }
          break;
        case 'friend_action':
          if (ev.action === 'request') {
            const sender = mapRemotePeerToProfile(ev.from);
            setRequests((prev) => [
              {
                id: `req-${Date.now()}`,
                user: sender,
                direction: 'received',
                timeAgo: 'Just now',
              },
              ...prev,
            ]);
            showToast(`${sender.name} sent you a friend request!`);
          }
          break;
        case 'partner_left':
          if (ev.roomId === liveRoomRef.current) {
            voiceEngine.stop();
            setLiveRoomId(null);
            liveRoomRef.current = null;
            setCallLiveInBackground(false);
            setIsPartnerTyping(false);
            setMessages((prev) => [
              ...prev,
              {
                id: `left-${Date.now()}`,
                sender: 'system',
                text:
                  ev.reason === 'next'
                    ? 'Partner skipped to a new conversation. Tap Next to meet someone new!'
                    : 'Stranger disconnected from this session.',
                time: getCurrentTimeLabel(),
              },
            ]);
            showToast('Stranger left the conversation');
            setSessionState((curr) => (curr === 'on_call' ? 'chatting' : curr));
          }
          break;
        case 'moderation_notice':
          showToast(ev.message);
          break;
        case 'report_confirmed':
          showToast('Report submitted. User blocked and disconnected.');
          break;
        case 'error':
          showToast(ev.message);
          break;
        default:
          break;
      }
    };

    const client = new RealtimeClient(handleServerEvent, setWsConnected);
    clientRef.current = client;
    client.connect();

    return () => {
      clearFallbackTimer();
      voiceEngine.stop();
      client.destroy();
    };
  }, []);

  // Live call timer
  useEffect(() => {
    if (sessionState !== 'on_call' && !callLiveInBackground) return;
    const id = window.setInterval(() => {
      setCallSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [sessionState, callLiveInBackground]);

  // Sync mute state to WebRTC audio tracks
  useEffect(() => {
    voiceRef.current?.setMuted(muted);
  }, [muted]);

  const startDemoMatch = (mode: MatchMode, offset = 0) => {
    clearFallbackTimer();
    voiceRef.current?.stop();
    if (liveRoomRef.current) {
      clientRef.current?.send({ type: 'end_session', roomId: liveRoomRef.current });
      setLiveRoomId(null);
      liveRoomRef.current = null;
    }
    clientRef.current?.send({ type: 'leave_queue' });

    const nextIdx = (strangerIdx + offset) % INTERNATIONAL_STRANGERS.length;
    const matched = INTERNATIONAL_STRANGERS[nextIdx];
    setStrangerIdx(nextIdx);
    setActivePartner(matched);
    setCallSeconds(0);
    setMuted(false);
    setFriendRequested(false);
    setShowDemoFallback(false);

    if (mode === 'voice') {
      setSessionState('on_call');
      setCallLiveInBackground(true);
    } else {
      setMessages([
        {
          id: `demo-${Date.now()}`,
          sender: 'stranger',
          text: `Hey! 👋 I'm ${matched.name} from ${matched.country}. How's your day going?`,
          time: getCurrentTimeLabel(),
        },
      ]);
      setCallLiveInBackground(false);
      setSessionState('chatting');
    }
  };

  const beginMatching = (mode: MatchMode, nextOffset = 0, isNext = false) => {
    clearFallbackTimer();
    voiceRef.current?.stop();
    setSelectedMode(mode);
    setView('app');
    setMainTab('home');
    setSessionState('searching');
    setCallLiveInBackground(false);
    setFriendRequested(false);
    setShowDemoFallback(false);
    setQueueHint(undefined);

    const sent = clientRef.current?.send({
      type: isNext ? 'next_stranger' : 'join_queue',
      mode,
      language: prefs.language,
      interests: prefs.interests,
      hideIpRelay: prefs.hideIpRelay,
    });

    setLiveRoomId(null);
    liveRoomRef.current = null;

    if (sent) {
      // If solo user waits 4.5s with no second user in queue yet, show optional Demo button
      demoFallbackTimerRef.current = window.setTimeout(() => {
        setShowDemoFallback(true);
      }, 4500);
    } else {
      // Offline preview fallback if backend isn't reachable
      demoFallbackTimerRef.current = window.setTimeout(() => {
        startDemoMatch(mode, nextOffset);
      }, 1200);
    }
  };

  const handleNextStranger = () => {
    const targetMode: MatchMode =
      sessionState === 'on_call' || callLiveInBackground ? 'voice' : 'chat';
    showToast('Finding your next match...');
    beginMatching(targetMode, 1, true);
  };

  const handleEndCall = () => {
    voiceRef.current?.stop();
    if (liveRoomRef.current) {
      clientRef.current?.send({
        type: 'end_session',
        roomId: liveRoomRef.current,
      });
      setLiveRoomId(null);
      liveRoomRef.current = null;
    }

    const mins = Math.max(1, Math.round(callSeconds / 60));
    setHistory((prev) => [
      {
        id: `h-${Date.now()}`,
        user: activePartner,
        type: 'call',
        summary: 'Voice Call',
        duration: `${mins} min`,
        dateLabel: 'Just now',
      },
      ...prev,
    ]);
    setCallLiveInBackground(false);
    setSessionState('idle');
    showToast(`Call with ${activePartner.name} ended`);
  };

  const handleSendMessage = (text: string) => {
    const clientMsgId = `me-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const outgoing: ChatMessage = {
      id: clientMsgId,
      sender: 'me',
      text,
      time: getCurrentTimeLabel(),
      status: liveRoomRef.current ? 'sent' : 'read',
    };
    setMessages((prev) => [...prev, outgoing]);

    if (liveRoomRef.current && clientRef.current?.isConnected()) {
      clientRef.current.send({
        type: 'chat_message',
        roomId: liveRoomRef.current,
        clientMsgId,
        text,
      });
      return;
    }

    // Demo fallback reply when chatting in offline/solo demo mode
    setIsPartnerTyping(true);
    window.setTimeout(() => {
      setIsPartnerTyping(false);
      const replyText =
        SIMULATED_REPLIES[replyCounter.current % SIMULATED_REPLIES.length];
      replyCounter.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `st-${Date.now()}`,
          sender: 'stranger',
          text: replyText,
          time: getCurrentTimeLabel(),
        },
      ]);
    }, 1050);
  };

  const handleTypingChange = (isTyping: boolean) => {
    if (liveRoomRef.current && clientRef.current?.isConnected()) {
      clientRef.current.send({
        type: 'typing',
        roomId: liveRoomRef.current,
        isTyping,
      });
    }
  };

  const handleSendDemoPhoto = () => {
    const clientMsgId = `img-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      {
        id: clientMsgId,
        sender: 'me',
        imageUrl: APP_IMAGES.heroPc,
        text: 'Golden hour view right now ✨',
        time: getCurrentTimeLabel(),
        status: 'read',
      },
    ]);
    showToast('Photo shared in ephemeral chat');
  };

  const handleAddFriend = () => {
    if (friendRequested) return;
    setFriendRequested(true);
    if (liveRoomRef.current) {
      clientRef.current?.send({
        type: 'friend_action',
        roomId: liveRoomRef.current,
        action: 'request',
      });
    }
    setRequests((prev) => [
      {
        id: `req-${Date.now()}`,
        user: activePartner,
        direction: 'sent',
        timeAgo: 'Just now',
      },
      ...prev,
    ]);
    showToast(`Friend request sent to ${activePartner.name}`);
  };

  const handleReportSubmit = (reason: string) => {
    setShowReport(false);
    setBlockedCount((c) => c + 1);
    if (liveRoomRef.current) {
      clientRef.current?.send({
        type: 'report_user',
        roomId: liveRoomRef.current,
        reason,
      });
    }
    showToast(`Reported (${reason}). Finding someone new...`);
    handleNextStranger();
  };

  const handleOpenFriendCall = (friend: StrangerProfile) => {
    clearFallbackTimer();
    voiceRef.current?.stop();
    setLiveRoomId(null);
    liveRoomRef.current = null;
    setActivePartner(friend);
    setCallSeconds(0);
    setMuted(false);
    setFriendRequested(true);
    setCallLiveInBackground(true);
    setSessionState('on_call');
  };

  const handleOpenFriendChat = (friend: StrangerProfile) => {
    clearFallbackTimer();
    setLiveRoomId(null);
    liveRoomRef.current = null;
    setActivePartner(friend);
    setFriendRequested(true);
    setMessages(INITIAL_MESSAGES);
    setSessionState('chatting');
  };

  const handleInstallButtonClick = async () => {
    if (pwa.canPromptNative) {
      const outcome = await pwa.triggerNativeInstall();
      if (outcome === 'accepted') {
        showToast('Installing Talk2Stranger to your device!');
        return;
      }
    }
    setShowInstall(true);
  };

  const openInfoPage = (slug: InfoPageSlug) => {
    setInfoSlug(slug);
    setView('info');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const receivedCount = requests.filter((r) => r.direction === 'received').length;
  const isMobileFullStage = sessionState !== 'idle';

  const recentChatsList = [
    { user: friends[1] || INITIAL_FRIENDS[1], meta: 'Voice Call · 12 min', ago: '2m', unread: true },
    { user: friends[0] || INITIAL_FRIENDS[0], meta: 'Text Chat · 8 min', ago: '10m', unread: false },
    { user: friends[2] || INITIAL_FRIENDS[2], meta: 'Voice Call · 5 min', ago: '1h', unread: false },
    { user: friends[3] || INITIAL_FRIENDS[3], meta: 'Text Chat · 7 min', ago: '2h', unread: false },
  ].filter((c) =>
    c.user.name.toLowerCase().includes(chatSearch.trim().toLowerCase())
  );

  // VIEW 1: LANDING PAGE
  if (view === 'landing') {
    return (
      <>
        <LandingPage
          theme={theme}
          selectedMode={selectedMode}
          onSelectMode={setSelectedMode}
          is18Plus={is18Plus}
          onToggle18Plus={setIs18Plus}
          agreedRules={agreedRules}
          onToggleRules={setAgreedRules}
          onlineCount={onlineCount}
          prefs={prefs}
          onStartMatching={() => beginMatching(selectedMode)}
          onOpenMenuDrawer={() => setDrawerOpen(true)}
          onOpenRulesPage={() => openInfoPage('safety')}
          onOpenInstallModal={() => void handleInstallButtonClick()}
          onOpenPrefsModal={() => setShowPrefs(true)}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        />

        <LandingMenuDrawer
          open={drawerOpen}
          theme={theme}
          onClose={() => setDrawerOpen(false)}
          onOpenPage={openInfoPage}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          onStartTalking={() => beginMatching(selectedMode)}
          onOpenAppHome={() => {
            setView('app');
            setMainTab('home');
            setSessionState('chatting');
            setActivePartner(INITIAL_FRIENDS[0]);
          }}
        />

        {showRules && <RulesModal onClose={() => setShowRules(false)} />}
        {showInstall && (
          <InstallModal
            platform={pwa.platform}
            isInstalled={pwa.isInstalled}
            canPromptNative={pwa.canPromptNative}
            onTriggerNative={pwa.triggerNativeInstall}
            onClose={() => setShowInstall(false)}
          />
        )}
        {showPrefs && (
          <PreferencesModal
            prefs={prefs}
            onUpdate={(p) => setPrefs((prev) => ({ ...prev, ...p }))}
            onClose={() => setShowPrefs(false)}
          />
        )}
      </>
    );
  }

  // VIEW 2: CONSUMER PAGES (Features, Blog & Updates, Safety, FAQ, About, Terms, Privacy, Contact)
  if (view === 'info') {
    return (
      <InfoPageView
        slug={infoSlug}
        theme={theme}
        onBackToLanding={() => setView('landing')}
        onNavigatePage={openInfoPage}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onStartTalking={() => beginMatching(selectedMode)}
      />
    );
  }

  // VIEW 3: INSIDE APP WORKSPACE
  return (
    <div className="app-shell" id="app-shell">
      {/* Desktop Left Dark Lakeside Navigation Rail */}
      <aside className="desktop-rail" aria-label="Main navigation">
        <div className="rail-top">
          <button
            type="button"
            className="rail-brand"
            onClick={() => setView('landing')}
            title="Back to Landing Page"
          >
            <BrandLogo greenWave />
          </button>

          <nav className="rail-nav">
            <button
              type="button"
              id="rail-tab-home"
              className={`rail-nav-btn ${mainTab === 'home' ? 'is-active' : ''}`}
              onClick={() => setMainTab('home')}
            >
              <span className="rail-nav-left">
                <Home size={18} />
                <span>Home</span>
              </span>
              {callLiveInBackground && (
                <span className="rail-live-dot" title="On call" />
              )}
            </button>

            <button
              type="button"
              id="rail-tab-friends"
              className={`rail-nav-btn ${mainTab === 'friends' ? 'is-active' : ''}`}
              onClick={() => setMainTab('friends')}
            >
              <span className="rail-nav-left">
                <Users size={18} />
                <span>Friends</span>
              </span>
              {receivedCount > 0 && <span className="rail-badge">{receivedCount}</span>}
            </button>

            <button
              type="button"
              id="rail-tab-history"
              className={`rail-nav-btn ${mainTab === 'history' ? 'is-active' : ''}`}
              onClick={() => setMainTab('history')}
            >
              <span className="rail-nav-left">
                <Clock size={18} />
                <span>History</span>
              </span>
            </button>

            <button
              type="button"
              id="rail-tab-settings"
              className={`rail-nav-btn ${mainTab === 'settings' ? 'is-active' : ''}`}
              onClick={() => setMainTab('settings')}
            >
              <span className="rail-nav-left">
                <Settings size={18} />
                <span>Settings</span>
              </span>
            </button>

            <button
              type="button"
              id="rail-toggle-theme"
              className="rail-nav-btn"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            >
              <span className="rail-nav-left">
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                <span>{theme === 'dark' ? 'Light Sunset' : 'Night Lake'}</span>
              </span>
            </button>
          </nav>
        </div>

        {/* Bottom Sunset Pier Mini-Card */}
        <div className="rail-promo-card">
          <img
            src={APP_IMAGES.heroPc}
            alt=""
            className="rail-promo-bg"
          />
          <div className="rail-promo-overlay" />
          <div className="rail-promo-content">
            <div className="rail-promo-title">
              Meet a Stranger
              <br />
              Anytime. ♡
            </div>
            <p className="rail-promo-sub">
              {wsConnected ? 'Live server connected · ' : ''}
              Voice call or chat — one click away.
            </p>
          </div>
          <div className="rail-promo-actions">
            <button
              type="button"
              className="rail-mini-btn"
              onClick={() => beginMatching('voice', 1)}
            >
              <Phone size={13} />
              <span>Call</span>
            </button>
            <button
              type="button"
              className="rail-mini-btn rail-mini-btn--dark"
              onClick={() => beginMatching('chat', 1)}
            >
              <MessageCircle size={13} />
              <span>Chat</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Middle Panel Column */}
      <section
        className={`list-column ${isMobileFullStage ? 'mobile-hidden' : ''}`}
      >
        <BotanicalLeafSvg className="botanical-accent--tr" />
        <BotanicalLeafSvg className="botanical-accent--br" />

        {mainTab === 'home' && (
          <>
            <header className="panel-header">
              <div className="panel-header-left">
                <h2 className="panel-title">Chats</h2>
                <span className="mini-online-pill" title={wsConnected ? 'Real-time engine online' : 'Connecting...'}>
                  <span className="online-dot" />
                  {onlineCount.toLocaleString()}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Toggle Theme"
                  onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
                >
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Matching Filters"
                  onClick={() => setShowPrefs(true)}
                >
                  <SlidersHorizontal size={16} />
                </button>
              </div>
            </header>

            <div className="home-quick-match">
              <button
                type="button"
                id="btn-home-random-call"
                className="home-match-btn home-match-btn--voice"
                onClick={() => beginMatching('voice', 1)}
              >
                <Phone size={15} />
                <span>Random Call</span>
              </button>
              <button
                type="button"
                id="btn-home-random-chat"
                className="home-match-btn home-match-btn--chat"
                onClick={() => beginMatching('chat', 1)}
              >
                <MessageCircle size={15} />
                <span>Random Chat</span>
              </button>
            </div>

            <div className="search-box">
              <Search size={16} />
              <input
                type="text"
                placeholder="Search here..."
                value={chatSearch}
                onChange={(e) => setChatSearch(e.target.value)}
              />
            </div>

            <div className="panel-scroll">
              {recentChatsList.map((row) => (
                <div
                  key={row.user.id}
                  className={`person-card ${
                    sessionState !== 'idle' && activePartner.id === row.user.id
                      ? 'is-selected'
                      : ''
                  }`}
                >
                  <button
                    type="button"
                    className="person-main"
                    onClick={() => handleOpenFriendChat(row.user)}
                  >
                    <div className="avatar-wrap">
                      <img
                        src={row.user.avatar}
                        alt={row.user.name}
                        className="avatar-img"
                      />
                      {row.user.online && <span className="avatar-status-dot" />}
                    </div>
                    <div className="person-meta">
                      <div className="person-name">
                        <span>{row.user.name}</span>
                        <span style={{ fontSize: 13 }}>{row.user.flag}</span>
                      </div>
                      <div className="person-sub">{row.meta}</div>
                    </div>
                  </button>

                  <div className="chat-row-trailing">
                    <span className="chat-row-time">{row.ago}</span>
                    {row.unread && <span className="chat-unread-dot" />}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {mainTab === 'friends' && (
          <FriendsView
            friends={friends}
            requests={requests}
            activePartnerId={sessionState !== 'idle' ? activePartner.id : undefined}
            onCallFriend={handleOpenFriendCall}
            onChatFriend={handleOpenFriendChat}
            onAcceptRequest={(reqId) => {
              const found = requests.find((r) => r.id === reqId);
              if (found) {
                setFriends((prev) => [found.user, ...prev]);
                setRequests((prev) => prev.filter((r) => r.id !== reqId));
                showToast(`${found.user.name} added to your Friends!`);
              }
            }}
            onDeclineRequest={(reqId) => {
              setRequests((prev) => prev.filter((r) => r.id !== reqId));
              showToast('Friend request declined');
            }}
            onCancelSentRequest={(reqId) => {
              setRequests((prev) => prev.filter((r) => r.id !== reqId));
              showToast('Friend request canceled');
            }}
            onQuickMatch={() => beginMatching(selectedMode, 1)}
          />
        )}

        {mainTab === 'history' && (
          <HistoryView
            history={history}
            onCallUser={handleOpenFriendCall}
            onChatUser={handleOpenFriendChat}
          />
        )}

        {mainTab === 'settings' && (
          <SettingsView
            theme={theme}
            prefs={prefs}
            blockedCount={blockedCount}
            onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            onUpdatePrefs={(patch) => setPrefs((prev) => ({ ...prev, ...patch }))}
            onOpenRules={() => openInfoPage('safety')}
            onReturnLanding={() => {
              clearFallbackTimer();
              voiceRef.current?.stop();
              clientRef.current?.send({ type: 'leave_queue' });
              if (liveRoomRef.current) {
                clientRef.current?.send({ type: 'end_session', roomId: liveRoomRef.current });
                setLiveRoomId(null);
              }
              setCallLiveInBackground(false);
              setSessionState('idle');
              setView('landing');
            }}
            onToast={showToast}
          />
        )}
      </section>

      {/* Right Main Interactive Stage */}
      <main
        className={`stage-column ${!isMobileFullStage ? 'mobile-hidden' : ''}`}
      >
        {sessionState === 'searching' && (
          <SearchingScreen
            mode={selectedMode}
            prefs={prefs}
            queueHint={queueHint}
            showDemoFallback={showDemoFallback}
            onInstantDemo={() => startDemoMatch(selectedMode, 1)}
            onCancel={() => {
              clearFallbackTimer();
              clientRef.current?.send({ type: 'leave_queue' });
              setSessionState('idle');
            }}
            onOpenPrefs={() => setShowPrefs(true)}
          />
        )}

        {sessionState === 'on_call' && (
          <VoiceCallScreen
            partner={activePartner}
            theme={theme}
            callSeconds={callSeconds}
            muted={muted}
            speakerOn={speakerOn}
            anonymousAvatarMode={prefs.anonymousAvatarMode}
            friendRequested={friendRequested}
            onToggleMute={() => setMuted((m) => !m)}
            onToggleSpeaker={() => setSpeakerOn((s) => !s)}
            onEndCall={handleEndCall}
            onNextStranger={handleNextStranger}
            onOpenReport={() => setShowReport(true)}
            onSwitchToChat={() => {
              setCallLiveInBackground(true);
              setSessionState('chatting');
            }}
            onAddFriend={handleAddFriend}
          />
        )}

        {sessionState === 'chatting' && (
          <ChatScreen
            partner={activePartner}
            theme={theme}
            messages={messages}
            isPartnerTyping={isPartnerTyping}
            isOnCallInBackground={callLiveInBackground}
            callSeconds={callSeconds}
            friendRequested={friendRequested}
            onBack={() => setSessionState('idle')}
            onSendMessage={handleSendMessage}
            onTypingChange={handleTypingChange}
            onSendDemoPhoto={handleSendDemoPhoto}
            onStartVoiceCall={() => {
              if (liveRoomRef.current) {
                clientRef.current?.send({
                  type: 'call_upgrade',
                  roomId: liveRoomRef.current,
                  action: 'request',
                });
              }
              setCallLiveInBackground(true);
              setSessionState('on_call');
            }}
            onReturnToCall={() => setSessionState('on_call')}
            onNextStranger={handleNextStranger}
            onOpenReport={() => setShowReport(true)}
            onAddFriend={handleAddFriend}
          />
        )}

        {sessionState === 'idle' && (
          <div className="idle-stage">
            <img
              src={theme === 'dark' ? APP_IMAGES.lakeDark : APP_IMAGES.lakeLight}
              alt=""
              className="chat-wallpaper"
              style={{ opacity: 0.6 }}
            />
            <div className="idle-stage-card">
              <BrandLogo greenWave />
              <h2 className="idle-stage-title">Ready for a great conversation?</h2>
              <p className="idle-stage-sub">
                Start an instant encrypted voice call or text chat with someone new
                worldwide, or select a conversation from the left panel.
              </p>
              <div className="idle-cta-row">
                <button
                  type="button"
                  className="discover-btn discover-btn--voice"
                  onClick={() => beginMatching('voice', 1)}
                >
                  <Phone size={16} />
                  <span>Voice Call</span>
                </button>
                <button
                  type="button"
                  className="btn-outline-pill"
                  onClick={() => beginMatching('chat', 1)}
                >
                  Text Chat
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Phone-App Bottom Navigation */}
      {!isMobileFullStage && (
        <nav className="mobile-bottom-nav" aria-label="Bottom navigation">
          <button
            type="button"
            className={`bottom-nav-btn ${mainTab === 'home' ? 'is-active' : ''}`}
            onClick={() => setMainTab('home')}
          >
            <Home size={20} />
            <span>Home</span>
          </button>

          <button
            type="button"
            className={`bottom-nav-btn ${mainTab === 'friends' ? 'is-active' : ''}`}
            onClick={() => setMainTab('friends')}
          >
            <Users size={20} />
            <span>Friends</span>
          </button>

          <button
            type="button"
            className={`bottom-nav-btn ${mainTab === 'history' ? 'is-active' : ''}`}
            onClick={() => setMainTab('history')}
          >
            <Clock size={20} />
            <span>History</span>
          </button>

          <button
            type="button"
            className={`bottom-nav-btn ${mainTab === 'settings' ? 'is-active' : ''}`}
            onClick={() => setMainTab('settings')}
          >
            <Settings size={20} />
            <span>Settings</span>
          </button>
        </nav>
      )}

      {/* Global Modals & Toast */}
      {showReport && (
        <ReportModal
          partnerName={activePartner.name}
          onClose={() => setShowReport(false)}
          onSubmit={handleReportSubmit}
        />
      )}
      {showRules && <RulesModal onClose={() => setShowRules(false)} />}
      {showInstall && (
        <InstallModal
          platform={pwa.platform}
          isInstalled={pwa.isInstalled}
          canPromptNative={pwa.canPromptNative}
          onTriggerNative={pwa.triggerNativeInstall}
          onClose={() => setShowInstall(false)}
        />
      )}
      {showPrefs && (
        <PreferencesModal
          prefs={prefs}
          onUpdate={(patch) => setPrefs((prev) => ({ ...prev, ...patch }))}
          onClose={() => setShowPrefs(false)}
        />
      )}
      {toastMsg && (
        <div className="toast-banner" role="status" aria-live="polite">
          <span className="online-dot" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};

export default App;

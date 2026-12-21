import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  Clock,
  Heart,
  Moon,
  Phone,
  Settings,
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
import {
  ChatBubbleFilledIcon,
  FriendsFilledIcon,
  FriendsOutlineIcon,
  HistoryClockIcon,
  PhoneFilledIcon,
  SettingsGearIcon,
} from './components/NativeIcons';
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

export const App: React.FC = () => {
  const pwa = usePwaInstall();

  const [view, setView] = useState<AppView>('landing');
  const [infoSlug, setInfoSlug] = useState<InfoPageSlug>('blog');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [theme, setTheme] = useState<ThemeMode>('light');
  const [mainTab, setMainTab] = useState<MainTab>('friends');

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
    setMainTab('friends');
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
  const showMobileBottomNav = !isMobileFullStage || sessionState === 'searching';
  const handleBottomTabClick = (tab: MainTab) => {
    if (sessionState === 'searching') {
      clearFallbackTimer();
      clientRef.current?.send({ type: 'leave_queue' });
      setSessionState('idle');
    }
    setMainTab(tab);
  };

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
            setMainTab('friends');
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

  // VIEW 3: INSIDE APP WORKSPACE (4-column PC / Web View + native Mobile App)
  return (
    <div className="app-shell" id="app-shell">
      {/* Desktop Top Utility Strip (right-aligned bell + profile avatar on PC) */}
      <div className="desktop-top-utils" aria-label="Account shortcuts">
        <button
          type="button"
          className="desktop-util-btn"
          aria-label="Friend requests"
          onClick={() => {
            setMainTab('friends');
            if (sessionState === 'searching') setSessionState('idle');
          }}
        >
          <Bell size={17} />
          {receivedCount > 0 && <span className="desktop-util-dot" />}
        </button>
        <img
          src={APP_IMAGES.avatar2}
          alt="Your profile"
          className="desktop-util-avatar"
        />
      </div>

      {/* Desktop Left Navigation Rail (1:1 match to pasted_2.png PC View) */}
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
              id="rail-tab-friends"
              className={`rail-nav-btn ${mainTab === 'friends' || mainTab === 'home' ? 'is-active' : ''}`}
              onClick={() => handleBottomTabClick('friends')}
            >
              <span className="rail-nav-left">
                <Users size={18} />
                <span>Friends</span>
              </span>
              {callLiveInBackground ? (
                <span className="rail-live-dot" title="On call" />
              ) : (
                receivedCount > 0 && <span className="rail-badge">{receivedCount}</span>
              )}
            </button>

            <button
              type="button"
              id="rail-tab-history"
              className={`rail-nav-btn ${mainTab === 'history' ? 'is-active' : ''}`}
              onClick={() => handleBottomTabClick('history')}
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
              onClick={() => handleBottomTabClick('settings')}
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
                <span>{theme === 'dark' ? 'Light Sunset' : 'Dark Mode'}</span>
              </span>
            </button>
          </nav>
        </div>

        {/* Sleek Dark-Emerald Promo Card (exact pasted_2.png bottom-left) */}
        <button
          type="button"
          className="rail-promo-card"
          onClick={() => beginMatching(selectedMode, 1)}
          title="Find a Random Stranger"
        >
          <span className="rail-promo-heart" aria-hidden="true">
            <Heart size={20} strokeWidth={2} />
          </span>
          <span className="rail-promo-title">
            Meet new people.
            <br />
            Talk freely.
          </span>
          <svg
            className="rail-promo-wave"
            viewBox="0 0 220 44"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,28 C38,4 72,42 110,20 C148,0 182,36 220,16"
              fill="none"
              stroke="rgba(34,197,94,0.8)"
              strokeWidth="1.8"
            />
            <path
              d="M0,34 C46,16 86,44 128,26 C168,8 194,38 220,24"
              fill="none"
              stroke="rgba(74,222,128,0.4)"
              strokeWidth="1.2"
            />
          </svg>
        </button>
      </aside>

      {/* Middle Panel Column (Sunset Lake Wallpaper + Light/Dark Scrim) */}
      <section
        className={`list-column ${isMobileFullStage ? 'mobile-hidden' : ''}`}
      >
        <img
          src={APP_IMAGES.lakeLight}
          alt=""
          className="list-column-wallpaper"
        />
        <div className="list-column-scrim" aria-hidden="true" />

        <div className="list-column-content">
          {(mainTab === 'friends' || mainTab === 'home') && (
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
              onQuickMatch={(mode) => beginMatching(mode || selectedMode, 1)}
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
        </div>
      </section>

      {/* Main Interactive Stage */}
      <main
        className={`stage-column ${!isMobileFullStage ? 'mobile-hidden' : ''}`}
      >
        {sessionState === 'searching' && (
          <SearchingScreen
            mode={selectedMode}
            theme={theme}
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
            onOpenSettings={() => {
              clearFallbackTimer();
              clientRef.current?.send({ type: 'leave_queue' });
              setSessionState('idle');
              setMainTab('settings');
            }}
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
              src={APP_IMAGES.lakeLight}
              alt=""
              className="chat-wallpaper"
            />
            <div className="chat-wallpaper-fade" aria-hidden="true" />
            <div className="idle-stage-card">
              <BrandLogo greenWave />
              <h2 className="idle-stage-title">Ready for a great conversation?</h2>
              <p className="idle-stage-sub">
                Start an instant encrypted voice call or text chat with someone new
                worldwide, or select a friend from the panel.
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

      {/* Desktop Right Profile & Quick Actions Panel (PC / Web View per pasted_2.png) */}
      <aside className="profile-column" aria-label="Partner profile">
        <div className="profile-col-header">Profile</div>

        <div className="profile-card-main">
          <div className="profile-avatar-ring">
            <img
              src={activePartner.avatar}
              alt={activePartner.name}
              className="profile-avatar-img"
            />
          </div>
          <h3 className="profile-name">{activePartner.name}</h3>
          <div className="profile-status">
            <span className="online-dot" style={{ width: 7, height: 7 }} />
            <span>{callLiveInBackground ? 'On call' : 'Online'}</span>
          </div>
        </div>

        <div className="profile-about">
          <div className="profile-section-label">About Me</div>
          <p className="profile-about-text">
            {activePartner.country ? `${activePartner.flag} ${activePartner.country} · ` : ''}
            Just here to chat! 😊
          </p>
          {activePartner.interests.length > 0 && (
            <div className="profile-interest-row">
              {activePartner.interests.slice(0, 3).map((tag) => (
                <span key={tag} className="profile-interest-pill">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="profile-quick-actions">
          <div className="profile-section-label">Quick Actions</div>
          <div className="profile-action-grid">
            <button
              type="button"
              className="profile-action-btn"
              onClick={() => handleOpenFriendCall(activePartner)}
            >
              <PhoneFilledIcon size={17} />
              <span>Voice Call</span>
            </button>
            <button
              type="button"
              className="profile-action-btn profile-action-btn--green"
              onClick={() => handleOpenFriendChat(activePartner)}
            >
              <ChatBubbleFilledIcon size={18} />
              <span>Text Chat</span>
            </button>
          </div>
          <button
            type="button"
            className="btn-green-pill profile-random-cta"
            onClick={() => beginMatching(selectedMode, 1)}
          >
            Find Random Stranger
          </button>
        </div>
      </aside>

      {/* Mobile Floating 3-Tab Pill Bottom Navigation (1:1 match to pasted.png & pasted_4.png) */}
      {showMobileBottomNav && (
        <nav className="mobile-bottom-nav" aria-label="Bottom navigation">
          <button
            type="button"
            id="bottom-tab-friends"
            className={`bottom-nav-btn ${mainTab === 'friends' || mainTab === 'home' ? 'is-active' : ''}`}
            onClick={() => handleBottomTabClick('friends')}
          >
            {mainTab === 'friends' || mainTab === 'home' ? (
              <FriendsFilledIcon size={25} />
            ) : (
              <FriendsOutlineIcon size={25} />
            )}
            <span>Friends</span>
            {(mainTab === 'friends' || mainTab === 'home') && (
              <span className="bottom-nav-indicator" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            id="bottom-tab-history"
            className={`bottom-nav-btn ${mainTab === 'history' ? 'is-active' : ''}`}
            onClick={() => handleBottomTabClick('history')}
          >
            <HistoryClockIcon size={24} />
            <span>History</span>
            {mainTab === 'history' && (
              <span className="bottom-nav-indicator" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            id="bottom-tab-settings"
            className={`bottom-nav-btn ${mainTab === 'settings' ? 'is-active' : ''}`}
            onClick={() => handleBottomTabClick('settings')}
          >
            <SettingsGearIcon size={24} />
            <span>Settings</span>
            {mainTab === 'settings' && (
              <span className="bottom-nav-indicator" aria-hidden="true" />
            )}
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

import React from 'react';
import {
  Ban,
  Bell,
  ChevronRight,
  EyeOff,
  Info,
  LogOut,
  Moon,
  Settings,
  Shield,
  Sun,
  User,
} from 'lucide-react';
import type { ThemeMode, UserPreferences } from '../types/app';

interface SettingsViewProps {
  theme: ThemeMode;
  prefs: UserPreferences;
  blockedCount: number;
  onToggleTheme: () => void;
  onUpdatePrefs: (patch: Partial<UserPreferences>) => void;
  onOpenRules: () => void;
  onReturnLanding: () => void;
  onToast: (msg: string) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  theme,
  prefs,
  blockedCount,
  onToggleTheme,
  onUpdatePrefs,
  onOpenRules,
  onReturnLanding,
  onToast,
}) => {
  return (
    <>
      <header className="panel-header">
        <div className="panel-header-left">
          <Settings size={22} />
          <h2 className="panel-title">Settings</h2>
        </div>
      </header>

      <div className="panel-scroll">
        <div className="settings-group">
          <button
            type="button"
            id="btn-toggle-theme"
            className="settings-row"
            onClick={onToggleTheme}
          >
            <div className="settings-row-left">
              {theme === 'dark' ? <Moon size={19} /> : <Sun size={19} />}
              <div>
                <div>Appearance</div>
                <div className="settings-row-desc">
                  {theme === 'dark'
                    ? 'Night Lake (Dark Mode)'
                    : 'Golden Sunset (Light Mode)'}
                </div>
              </div>
            </div>
            <span className={`toggle-switch ${theme === 'dark' ? 'is-on' : ''}`} />
          </button>

          <button
            type="button"
            className="settings-row"
            onClick={() =>
              onToast('Anonymous Guest Session active · Optional Google Sign-In ready in Step 2')
            }
          >
            <div className="settings-row-left">
              <User size={19} />
              <div>
                <div>Account Settings</div>
                <div className="settings-row-desc">Guest · Trust Score 98/100</div>
              </div>
            </div>
            <ChevronRight size={17} opacity={0.5} />
          </button>

          <button
            type="button"
            className="settings-row"
            onClick={() =>
              onUpdatePrefs({ notifications: !prefs.notifications })
            }
          >
            <div className="settings-row-left">
              <Bell size={19} />
              <div>
                <div>Notifications</div>
                <div className="settings-row-desc">Incoming friend calls &amp; chats</div>
              </div>
            </div>
            <span
              className={`toggle-switch ${prefs.notifications ? 'is-on' : ''}`}
            />
          </button>

          <button
            type="button"
            className="settings-row"
            onClick={() =>
              onUpdatePrefs({ hideIpRelay: !prefs.hideIpRelay })
            }
          >
            <div className="settings-row-left">
              <Shield size={19} />
              <div>
                <div>Privacy &amp; Safety (Hide IP Relay)</div>
                <div className="settings-row-desc">
                  Route voice calls via encrypted TURN relay
                </div>
              </div>
            </div>
            <span
              className={`toggle-switch ${prefs.hideIpRelay ? 'is-on' : ''}`}
            />
          </button>

          <button
            type="button"
            className="settings-row"
            onClick={() =>
              onUpdatePrefs({
                anonymousAvatarMode: !prefs.anonymousAvatarMode,
              })
            }
          >
            <div className="settings-row-left">
              <EyeOff size={19} />
              <div>
                <div>Anonymous Silhouette Calls</div>
                <div className="settings-row-desc">
                  Show neutral silhouette avatar on random calls
                </div>
              </div>
            </div>
            <span
              className={`toggle-switch ${
                prefs.anonymousAvatarMode ? 'is-on' : ''
              }`}
            />
          </button>

          <button
            type="button"
            className="settings-row"
            onClick={() =>
              onToast(
                blockedCount === 0
                  ? 'No blocked users yet'
                  : `${blockedCount} user(s) blocked and isolated from matching`
              )
            }
          >
            <div className="settings-row-left">
              <Ban size={19} />
              <div>
                <div>Blocked Users</div>
                <div className="settings-row-desc">{blockedCount} blocked</div>
              </div>
            </div>
            <ChevronRight size={17} opacity={0.5} />
          </button>

          <button type="button" className="settings-row" onClick={onOpenRules}>
            <div className="settings-row-left">
              <Info size={19} />
              <div>
                <div>About Talk2Stranger</div>
                <div className="settings-row-desc">v1.0 · Zero-Log Ephemeral Engine</div>
              </div>
            </div>
            <ChevronRight size={17} opacity={0.5} />
          </button>

          <button
            type="button"
            className="settings-row settings-row--danger"
            onClick={onReturnLanding}
          >
            <div className="settings-row-left">
              <LogOut size={19} />
              <span>Return to Landing Page</span>
            </div>
          </button>
        </div>
      </div>
    </>
  );
};

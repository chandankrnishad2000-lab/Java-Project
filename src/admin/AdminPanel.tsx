import React, { useMemo, useState } from 'react';
import { ShieldAlert, Sliders, Lock, Unlock, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

const ADMIN_USER = 'admin';
const ADMIN_PASS = '123';

type ControlItem = {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
};

export default function AdminPanel() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [authed, setAuthed] = useState(false);

  const [controls, setControls] = useState<ControlItem[]>([
    { id: 'alerts', label: 'Critical Alerts', description: 'Broadcast alerts to all operators and dashboards.', enabled: true },
    { id: 'autoticket', label: 'Auto Ticketing', description: 'Generate tickets for verified violations.', enabled: false },
    { id: 'lockdown', label: 'Zone Lockdown', description: 'Restrict access to critical zones during incidents.', enabled: false },
    { id: 'maintenance', label: 'Maintenance Mode', description: 'Pause new bookings and background automations.', enabled: false },
  ]);

  const isValid = useMemo(() => username.trim() === ADMIN_USER && password === ADMIN_PASS, [username, password]);

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();
    if (!isValid) {
      setError('Invalid credentials.');
      return;
    }
    setError('');
    setAuthed(true);
  };

  const handleLogout = () => {
    setAuthed(false);
    setUsername('');
    setPassword('');
  };

  const toggleControl = (id: string) => {
    setControls((prev) => prev.map((item) => item.id === id ? { ...item, enabled: !item.enabled } : item));
  };

  if (!authed) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 bg-slate-50">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800">Admin Access</h2>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Restricted Panel</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-800"
                placeholder="admin"
                autoComplete="username"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-800"
                placeholder="••••••"
                autoComplete="current-password"
              />
            </div>
            {error && (
              <div className="text-xs text-rose-600 font-semibold">{error}</div>
            )}
            <button
              type="submit"
              className={cn(
                "w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition",
                isValid ? "bg-slate-900 text-white hover:bg-slate-800" : "bg-slate-200 text-slate-500 cursor-not-allowed"
              )}
              disabled={!isValid}
            >
              <Lock className="w-4 h-4" />
              Enter Admin Panel
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full h-full p-6 bg-slate-50">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Admin Control Center</h2>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Secure operational settings</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-md text-xs font-bold uppercase tracking-wider hover:bg-slate-200"
          >
            <Unlock className="w-4 h-4" />
            Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <Sliders className="w-4 h-4 text-slate-500" />
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Operational Toggles</h3>
            </div>
            <div className="space-y-4">
              {controls.map((item) => (
                <button
                  key={item.id}
                  onClick={() => toggleControl(item.id)}
                  className={cn(
                    "w-full text-left p-4 rounded-lg border transition flex items-start justify-between gap-3",
                    item.enabled ? "border-emerald-200 bg-emerald-50/40" : "border-slate-200 bg-white"
                  )}
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-800">{item.label}</div>
                    <div className="text-xs text-slate-500 mt-1">{item.description}</div>
                  </div>
                  <div className={cn(
                    "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                    item.enabled ? "bg-emerald-600 text-white" : "bg-slate-200 text-slate-600"
                  )}>
                    {item.enabled ? 'Enabled' : 'Disabled'}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-4 h-4 text-slate-500" />
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Admin Actions</h3>
            </div>
            <div className="space-y-3 text-xs text-slate-600">
              <div className="p-4 rounded-lg border border-slate-200 bg-slate-50">
                Apply policy updates to all active zones.
              </div>
              <div className="p-4 rounded-lg border border-slate-200 bg-slate-50">
                Review system health reports before shift handover.
              </div>
              <div className="p-4 rounded-lg border border-slate-200 bg-slate-50">
                Export compliance logs for auditing.
              </div>
            </div>
            <button className="mt-4 w-full px-4 py-2 bg-indigo-600 text-white rounded-md text-xs font-bold uppercase tracking-wider hover:bg-indigo-700">
              Apply Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

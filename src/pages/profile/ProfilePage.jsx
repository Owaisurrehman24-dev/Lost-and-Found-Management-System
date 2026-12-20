import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Radio, ShieldCheck, Palette, Trash2, LogOut, Mail } from 'lucide-react';
import Avatar from '../../components/common/Avatar';
import Button from '../../components/common/Button';
import Toggle from '../../components/common/Toggle';
import TextField from '../../components/common/TextField';
import Alert from '../../components/common/Alert';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import usePreferences from '../../hooks/usePreferences';
import { validateFullName } from '../../utils/validators';

function PlannedTag() {
  return <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-500">Planned</span>;
}

// Profile + Settings. Only settings that really work are switched on;
// the rest are shown greyed out and labelled "Planned" (they are not Release 1 features).
export default function ProfilePage() {
  const { user, signOut, updateProfile } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const { realtimeEnabled, setRealtimeEnabled } = usePreferences();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.fullName);
  const [nameError, setNameError] = useState('');
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSave(event) {
    event.preventDefault();
    const problem = validateFullName(name);
    setNameError(problem);
    if (problem) return;
    setSaving(true);
    setServerError('');
    try {
      await updateProfile({ fullName: name });
      toast.success('Profile updated.');
      setEditing(false);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    try {
      await signOut();
      toast.info('You have been logged out.');
      navigate('/', { replace: true });
    } catch (err) {
      toast.error(err.message);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">My Profile</h1>

      <div className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
        <section className="card flex flex-col items-center p-6 text-center">
          <Avatar name={user.fullName || user.email} className="h-24 w-24 text-3xl" />
          {editing ? (
            <form onSubmit={handleSave} noValidate className="mt-4 w-full space-y-3 text-left">
              <Alert type="error">{serverError}</Alert>
              <TextField id="profile-name" label="Full Name" value={name} onChange={(e) => { setName(e.target.value); setNameError(''); }} error={nameError} />
              <div className="flex gap-2">
                <Button variant="secondary" className="flex-1" disabled={saving} onClick={() => { setEditing(false); setName(user.fullName); setNameError(''); setServerError(''); }}>
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" loading={saving}>Save</Button>
              </div>
            </form>
          ) : (
            <>
              <h2 className="mt-4 text-xl font-semibold">{user.fullName || 'Unnamed member'}</h2>
              <p className="mt-1 flex items-center gap-1 text-sm text-slate-500"><Mail className="h-3.5 w-3.5" /> {user.email}</p>
              <Button className="mt-5" onClick={() => setEditing(true)}>Edit Profile</Button>
            </>
          )}
        </section>

        <section className="card p-6">
          <h2 className="text-lg font-semibold">Account Settings</h2>
          <ul className="mt-4 divide-y divide-slate-100">
            <li className="flex items-center justify-between gap-4 py-4">
              <div className="flex items-center gap-3">
                <Radio className="h-5 w-5 text-brand-600" />
                <div>
                  <p className="text-sm font-medium text-slate-800">Real-Time Updates</p>
                  <p className="text-xs text-slate-500">Automatically refresh feeds when posts change. Saved on this device.</p>
                </div>
              </div>
              <Toggle checked={realtimeEnabled} onChange={setRealtimeEnabled} label="Real-Time Updates" />
            </li>
            <li className="flex items-center justify-between gap-4 py-4 opacity-60">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-brand-600" />
                <p className="text-sm font-medium text-slate-800">Email Notifications</p>
              </div>
              <PlannedTag />
            </li>
            <li className="flex items-center justify-between gap-4 py-4 opacity-60">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-brand-600" />
                <p className="text-sm font-medium text-slate-800">Privacy Settings</p>
              </div>
              <PlannedTag />
            </li>
            <li className="flex items-center justify-between gap-4 py-4">
              <div className="flex items-center gap-3">
                <Palette className="h-5 w-5 text-brand-600" />
                <p className="text-sm font-medium text-slate-800">Appearance</p>
              </div>
              <select disabled aria-label="Appearance" className="input w-36" defaultValue="light">
                <option value="light">Light Mode</option>
              </select>
            </li>
            <li className="flex items-center justify-between gap-4 py-4 opacity-60">
              <div className="flex items-center gap-3">
                <Trash2 className="h-5 w-5 text-red-500" />
                <p className="text-sm font-medium text-red-600">Delete Account</p>
              </div>
              <PlannedTag />
            </li>
          </ul>
          <div className="mt-2 border-t border-slate-100 pt-4">
            <button type="button" onClick={handleLogout} className="inline-flex items-center gap-2 text-sm font-semibold text-red-600 hover:underline">
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

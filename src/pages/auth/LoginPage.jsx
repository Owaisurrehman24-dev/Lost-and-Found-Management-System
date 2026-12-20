import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import AuthLayout from '../../components/layout/AuthLayout';
import TextField from '../../components/common/TextField';
import PasswordField from '../../components/common/PasswordField';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import OAuthButtons from '../../components/common/OAuthButtons';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import { validateLoginForm } from '../../utils/validators';
import { isSupabaseConfigured } from '../../utils/config';
import { DEMO_ACCOUNT } from '../../services/mock/mockStore';

export default function LoginPage() {
  const { signIn } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ email: '', password: '', remember: true });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function setField(name, value) {
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError('');
    const found = validateLoginForm(form);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    setSubmitting(true);
    try {
      await signIn(form);
      toast.success('Welcome back!');
      // PublicOnlyRoute redirects to the dashboard as soon as the user is logged in.
    } catch (err) {
      setServerError(err.message);
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Welcome Back!"
      subtitle="Login to your account"
      footer={
        <>
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-semibold text-brand-600 hover:underline">
            Sign Up
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Alert type="error">{serverError}</Alert>
        {!isSupabaseConfigured && (
          <Alert type="info">
            Demo account: <strong>{DEMO_ACCOUNT.email}</strong> / <strong>{DEMO_ACCOUNT.password}</strong>
          </Alert>
        )}
        <TextField
          id="login-email"
          label="Email Address"
          hideLabel
          icon={Mail}
          type="email"
          autoComplete="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setField('email', e.target.value)}
          error={errors.email}
        />
        <PasswordField
          id="login-password"
          hideLabel
          autoComplete="current-password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setField('password', e.target.value)}
          error={errors.password}
        />
        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-slate-600">
            <input
              type="checkbox"
              checked={form.remember}
              onChange={(e) => setField('remember', e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
            />
            Remember Me
          </label>
          <Link to="/forgot-password" className="font-medium text-brand-600 hover:underline">
            Forgot Password?
          </Link>
        </div>
        <Button type="submit" loading={submitting} className="w-full">
          Login
        </Button>
      </form>
      <div className="my-4 text-center text-xs text-slate-400">or</div>
      <OAuthButtons />
    </AuthLayout>
  );
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import PasswordField from '../../components/common/PasswordField';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import Spinner from '../../components/common/Spinner';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import { updatePassword } from '../../services/authService';
import { validatePassword } from '../../utils/validators';
import { isSupabaseConfigured } from '../../utils/config';

// Opened from the link in the password reset email. Supabase signs the person in
// temporarily from that link, then this page lets them choose a new password.
export default function ResetPasswordPage() {
  const { user, loading } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError('');
    const found = {};
    const passwordProblem = validatePassword(password);
    if (passwordProblem) found.password = passwordProblem;
    if (confirm !== password) found.confirm = 'Passwords do not match.';
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await updatePassword(password);
      toast.success('Your password has been updated.');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setServerError(err.message);
      setSubmitting(false);
    }
  }

  let content;
  if (!isSupabaseConfigured) {
    content = <Alert type="info">Password reset needs a real Supabase backend and is not available in demo mode.</Alert>;
  } else if (loading) {
    content = (
      <div className="flex justify-center py-6 text-brand-600">
        <Spinner className="h-6 w-6" />
      </div>
    );
  } else if (!user) {
    content = (
      <div className="space-y-4">
        <Alert type="error">This reset link is invalid or has expired.</Alert>
        <Button to="/forgot-password" className="w-full">
          Request a new link
        </Button>
      </div>
    );
  } else {
    content = (
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Alert type="error">{serverError}</Alert>
        <PasswordField
          id="reset-password"
          label="New password"
          hideLabel
          autoComplete="new-password"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <PasswordField
          id="reset-confirm"
          label="Confirm new password"
          hideLabel
          autoComplete="new-password"
          placeholder="Confirm new password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={errors.confirm}
        />
        <Button type="submit" loading={submitting} className="w-full">
          Update Password
        </Button>
      </form>
    );
  }

  return (
    <AuthLayout
      title="Choose a New Password"
      footer={
        <Link to="/login" className="font-semibold text-brand-600 hover:underline">
          Return to Login
        </Link>
      }
    >
      {content}
    </AuthLayout>
  );
}

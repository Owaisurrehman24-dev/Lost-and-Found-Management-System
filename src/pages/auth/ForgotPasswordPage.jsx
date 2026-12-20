import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import AuthLayout from '../../components/layout/AuthLayout';
import TextField from '../../components/common/TextField';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import { requestPasswordReset } from '../../services/authService';
import { validateEmail } from '../../utils/validators';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError('');
    setSuccess('');
    const problem = validateEmail(email);
    setError(problem);
    if (problem) return;

    setSubmitting(true);
    try {
      const { simulated } = await requestPasswordReset(email);
      setSuccess(
        simulated
          ? 'Demo mode: no email was really sent. With Supabase configured, a reset link would be emailed.'
          : 'If an account exists for that email, a password reset link is on its way. Please check your inbox.'
      );
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Forgot Password?"
      subtitle="Enter your email and we'll send you a reset link."
      footer={
        <Link to="/login" className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Return to Login
        </Link>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Alert type="error">{serverError}</Alert>
        <Alert type="success">{success}</Alert>
        <TextField
          id="forgot-email"
          label="Email Address"
          hideLabel
          icon={Mail}
          type="email"
          autoComplete="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
          }}
          error={error}
        />
        <Button type="submit" loading={submitting} className="w-full">
          Send Reset Link
        </Button>
      </form>
    </AuthLayout>
  );
}

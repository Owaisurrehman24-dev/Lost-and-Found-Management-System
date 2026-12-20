import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, User } from 'lucide-react';
import AuthLayout from '../../components/layout/AuthLayout';
import TextField from '../../components/common/TextField';
import PasswordField from '../../components/common/PasswordField';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import OAuthButtons from '../../components/common/OAuthButtons';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';
import { validateRegisterForm } from '../../utils/validators';

const EMPTY = { fullName: '', email: '', password: '', acceptedTerms: false };

export default function RegisterPage() {
  const { signUp } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function setField(name, value) {
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError('');
    setSuccessMessage('');
    const found = validateRegisterForm(form);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    setSubmitting(true);
    try {
      const { needsEmailConfirmation } = await signUp(form);
      if (needsEmailConfirmation) {
        setSuccessMessage('Account created! Please check your email and click the confirmation link, then log in.');
        setForm(EMPTY);
        setSubmitting(false);
      } else {
        toast.success('Your account has been created. Welcome!');
        // PublicOnlyRoute redirects to the dashboard automatically.
      }
    } catch (err) {
      setServerError(err.message);
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Create Your Account"
      subtitle="Join our community today!"
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-600 hover:underline">
            Login
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Alert type="error">{serverError}</Alert>
        <Alert type="success">{successMessage}</Alert>
        <TextField
          id="register-name"
          label="Full Name"
          hideLabel
          icon={User}
          autoComplete="name"
          placeholder="Full Name"
          value={form.fullName}
          onChange={(e) => setField('fullName', e.target.value)}
          error={errors.fullName}
        />
        <TextField
          id="register-email"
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
          id="register-password"
          hideLabel
          autoComplete="new-password"
          placeholder="Password (8+ characters, letters and numbers)"
          value={form.password}
          onChange={(e) => setField('password', e.target.value)}
          error={errors.password}
        />
        <div>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={form.acceptedTerms}
              onChange={(e) => setField('acceptedTerms', e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
            />
            I agree to the Terms &amp; Conditions
          </label>
          {errors.acceptedTerms && <p className="mt-1 text-xs text-red-600">{errors.acceptedTerms}</p>}
        </div>
        <Button type="submit" loading={submitting} className="w-full">
          Sign Up
        </Button>
      </form>
      <div className="my-4 text-center text-xs text-slate-400">or</div>
      <OAuthButtons />
    </AuthLayout>
  );
}

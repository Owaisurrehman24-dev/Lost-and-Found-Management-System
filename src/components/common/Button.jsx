import { Link } from 'react-router-dom';
import Spinner from './Spinner';

const VARIANTS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  success: 'btn-success',
  successSolid: 'btn-success-solid',
  danger: 'btn-danger',
  dangerSolid: 'btn-danger-solid',
  ghost: 'btn-ghost',
};

// A button that can also act as a link: pass `to="/somewhere"` to render a router link.
// <Button variant="primary" loading={saving}>Save</Button>
export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  to,
  type = 'button',
  className = '',
  children,
  disabled,
  ...rest
}) {
  const classes = `btn ${VARIANTS[variant]} ${size === 'sm' ? 'btn-sm' : ''} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled || loading} {...rest}>
      {loading && <Spinner className="h-4 w-4" />}
      {children}
    </button>
  );
}

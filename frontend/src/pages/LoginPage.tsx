import { FormEvent, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, ShieldCheck, Stamp, UserRound, type LucideIcon } from 'lucide-react';
import { useAppSelector } from '../app/hooks';
import { ROLE_HOME } from '../constants/workflow';
import { useLoginMutation } from '../services/authApi';
import { AuthLayout } from '../components/layout/AuthLayout';
import { FormField } from '../components/ui/FormField';
import { useToast } from '../components/ui/ToastProvider';

const DEMO_PASSWORD = 'password';

const demoAccounts: { role: string; email: string; icon: LucideIcon }[] = [
  { role: 'Customer', email: 'customer@tradelicense.test', icon: UserRound },
  { role: 'Reviewer', email: 'reviewer@tradelicense.test', icon: ClipboardCheck },
  { role: 'Approver', email: 'approver@tradelicense.test', icon: Stamp },
  { role: 'Admin', email: 'admin@tradelicense.test', icon: ShieldCheck }
];

type LocationState = { from?: Location; demo?: string } | null;

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState;
  const { notify } = useToast();
  const { token, user } = useAppSelector((s) => s.auth);
  const [login, { isLoading }] = useLoginMutation();
  const [email, setEmail] = useState(state?.demo ?? 'customer@tradelicense.test');
  const [password, setPassword] = useState(DEMO_PASSWORD);

  if (token && user) {
    return <Navigate to={ROLE_HOME[user.role]} replace />;
  }

  async function signIn(credentials: { email: string; password: string }) {
    try {
      const response = await login(credentials).unwrap();
      notify(`Welcome back, ${response.user.fullName}`, 'success');
      const redirectTo = state?.from?.pathname ?? ROLE_HOME[response.user.role];
      navigate(redirectTo, { replace: true });
    } catch {
      notify('Invalid email or password', 'error');
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void signIn({ email, password });
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your workspace, or jump straight in with a demo role.">
      <div className="demo-grid" role="group" aria-label="Demo accounts">
        {demoAccounts.map(({ role, email: demoEmail, icon: Icon }) => (
          <button
            key={demoEmail}
            type="button"
            className={`demo-card ${email === demoEmail ? 'selected' : ''}`}
            disabled={isLoading}
            onClick={() => {
              setEmail(demoEmail);
              setPassword(DEMO_PASSWORD);
              void signIn({ email: demoEmail, password: DEMO_PASSWORD });
            }}
          >
            <Icon size={18} aria-hidden />
            <span>{role}</span>
          </button>
        ))}
      </div>

      <div className="divider"><span>or use your email</span></div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <FormField label="Email" htmlFor="email">
          <input id="email" type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} />
        </FormField>
        <FormField label="Password" htmlFor="password" hint="Demo accounts use the password “password”.">
          <input id="password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} />
        </FormField>
        <button className="button primary lg block" type="submit" disabled={isLoading}>
          {isLoading ? 'Signing in…' : <>Sign in <ArrowRight size={18} /></>}
        </button>
      </form>

      <p className="auth-switch">
        New here? <Link className="inline-link" to="/register">Create a customer account</Link>
      </p>
    </AuthLayout>
  );
}

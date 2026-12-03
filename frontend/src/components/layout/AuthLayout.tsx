import { Link } from 'react-router-dom';
import { BadgeCheck, ClipboardCheck, FileStack, Stamp } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark';

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  wide?: boolean;
  children: React.ReactNode;
};

const highlights = [
  { icon: FileStack, text: 'Apply with guided document upload' },
  { icon: ClipboardCheck, text: 'Reviewers inspect every file' },
  { icon: Stamp, text: 'Approvers issue numbered licenses' },
  { icon: BadgeCheck, text: 'Anyone can verify a license' }
];

export function AuthLayout({ title, subtitle, wide = false, children }: AuthLayoutProps) {
  return (
    <div className="auth-shell">
      <aside className="auth-aside">
        <div className="hero-bg" aria-hidden>
          <span className="blob one" />
          <span className="blob two" />
          <span className="grid-lines" />
        </div>
        <Link to="/" className="brand">
          <BrandMark />
          <strong>TradeLicense</strong>
        </Link>
        <div className="auth-aside-copy">
          <h2>
            One place, from application to <span className="gradient-text">issued license</span>
          </h2>
          <ul>
            {highlights.map(({ icon: Icon, text }) => (
              <li key={text}><span className="feature-icon sm"><Icon size={16} /></span>{text}</li>
            ))}
          </ul>
        </div>
        <small className="auth-aside-foot">Demo environment · data resets when the server restarts</small>
      </aside>

      <main className="auth-main">
        <div className={`auth-card ${wide ? 'wide' : ''}`}>
          <Link to="/" className="brand auth-mobile-brand">
            <BrandMark size={34} />
            <strong>TradeLicense</strong>
          </Link>
          <h1>{title}</h1>
          <p className="muted">{subtitle}</p>
          {children}
        </div>
      </main>
    </div>
  );
}

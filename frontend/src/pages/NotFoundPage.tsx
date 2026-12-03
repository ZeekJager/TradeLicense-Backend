import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Lock } from 'lucide-react';

export function NotFoundPage({ forbidden = false }: { forbidden?: boolean }) {
  const Icon = forbidden ? Lock : Compass;
  return (
    <main className="error-page">
      <div className="hero-bg" aria-hidden>
        <span className="blob one" />
        <span className="blob two" />
      </div>
      <div className="error-card">
        <span className="feature-icon lg"><Icon size={28} /></span>
        <span className="error-code">{forbidden ? '403' : '404'}</span>
        <h1>{forbidden ? 'This area is off-limits' : 'Page not found'}</h1>
        <p className="muted">
          {forbidden ? 'Your role does not have access to this page.' : 'The page you asked for does not exist or has moved.'}
        </p>
        <Link className="button primary" to="/"><ArrowLeft size={16} /> Back to home</Link>
      </div>
    </main>
  );
}

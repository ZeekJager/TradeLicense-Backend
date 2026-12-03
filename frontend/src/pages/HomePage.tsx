import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  ClipboardCheck,
  FileStack,
  History,
  QrCode,
  ScanSearch,
  ShieldCheck,
  Stamp,
  UserRound,
  UsersRound
} from 'lucide-react';
import { BrandMark } from '../components/ui/BrandMark';
import { useAppSelector } from '../app/hooks';
import { ROLE_HOME } from '../constants/workflow';

const features = [
  { icon: FileStack, title: 'Guided applications', text: 'A step-by-step flow collects business details, required documents and the payment slip before anything is submitted.' },
  { icon: ScanSearch, title: 'Document inspection', text: 'Reviewers preview every uploaded file inline, then accept, reject or return the application with a reason.' },
  { icon: Stamp, title: 'Two-stage approval', text: 'Approvers issue the license or send it back for re-review, so no single person can push a license through.' },
  { icon: Banknote, title: 'Payment settlement', text: 'Fees are calculated per license type and the bank slip is tracked as its own settlement record.' },
  { icon: History, title: 'Full audit trail', text: 'Every transition is stored as an event with actor, status and comment, and shown as a timeline.' },
  { icon: QrCode, title: 'Public verification', text: 'Anyone can check a license by ID and see its holder, type, status and validity, with no account needed.' }
];

const flow = [
  { step: '01', title: 'Apply', text: 'Customer fills in trade name, commodity and license type.', icon: UserRound },
  { step: '02', title: 'Upload & pay', text: 'TIN certificate, bank letter, formation letter and bank slip.', icon: FileStack },
  { step: '03', title: 'Review', text: 'Reviewer inspects documents and payment evidence.', icon: ClipboardCheck },
  { step: '04', title: 'Approve & issue', text: 'Approver signs off and a numbered license is generated.', icon: BadgeCheck }
];

const roles = [
  { role: 'Customer', text: 'Apply, upload, pay, then update, renew or cancel issued licenses.', key: 'customer' },
  { role: 'Reviewer', text: 'Work the review queue and inspect every uploaded file.', key: 'reviewer' },
  { role: 'Approver', text: 'Make the final call and issue the license.', key: 'approver' },
  { role: 'Admin', text: 'Manage users, license types and fees, and export reports.', key: 'admin' }
];

export function HomePage() {
  const user = useAppSelector((state) => state.auth.user);
  const workspaceLink = user ? ROLE_HOME[user.role] : '/login';

  return (
    <div className="landing">
      <header className="landing-nav">
        <Link to="/" className="brand">
          <BrandMark />
          <strong>TradeLicense</strong>
        </Link>
        <nav className="landing-nav-links" aria-label="Sections">
          <a href="#features">Features</a>
          <a href="#workflow">Workflow</a>
          <a href="#roles">Roles</a>
          <Link to="/verify">Verify</Link>
        </nav>
        <div className="button-row">
          {user ? (
            <Link className="button primary" to={workspaceLink}>Open workspace <ArrowRight size={16} /></Link>
          ) : (
            <>
              <Link className="button ghost hide-sm" to="/login">Sign in</Link>
              <Link className="button primary" to="/register">Get started</Link>
            </>
          )}
        </div>
      </header>

      <section className="hero">
        <div className="hero-bg" aria-hidden>
          <span className="blob one" />
          <span className="blob two" />
          <span className="blob three" />
          <span className="grid-lines" />
        </div>

        <div className="hero-copy">
          <span className="hero-badge">
            <span className="pulse" aria-hidden />
            Spring Boot 4 · React 18 · Domain-driven design
          </span>
          <h1>
            Business licensing,
            <br />
            <span className="gradient-text">minus the paperwork maze</span>
          </h1>
          <p>
            TradeLicense takes a trade license from first application to an issued, verifiable certificate, with customers,
            reviewers and approvers working in one audited pipeline.
          </p>
          <div className="hero-cta">
            <Link className="button primary lg" to={workspaceLink}>
              Try the live demo <ArrowRight size={18} />
            </Link>
            <Link className="button glass lg" to="/verify">
              <BadgeCheck size={18} /> Verify a license
            </Link>
          </div>
          <ul className="hero-trust">
            <li><ShieldCheck size={16} /> Role-based access</li>
            <li><History size={16} /> Every step audited</li>
            <li><UsersRound size={16} /> 4 demo roles</li>
          </ul>
        </div>

        <div className="hero-visual" aria-label="Example trade license">
          <div className="license-mock">
            <div className="license-mock-head">
              <BrandMark size={36} />
              <div>
                <small>Trade license certificate</small>
                <strong>TL-2026-000184</strong>
              </div>
              <span className="status-badge status-license_issued"><i aria-hidden />Issued</span>
            </div>
            <div className="license-mock-body">
              <div><small>Trade name</small><strong>Abebe Coffee Export</strong></div>
              <div><small>License type</small><strong>PLC</strong></div>
              <div><small>Commodity</small><strong>Coffee export</strong></div>
              <div><small>Valid until</small><strong>Dec 2027</strong></div>
            </div>
            <div className="license-mock-progress" aria-hidden>
              <span /><span /><span /><span />
            </div>
            <div className="license-mock-foot">
              <span><ClipboardCheck size={14} /> Reviewed</span>
              <span><Stamp size={14} /> Approved</span>
              <QrCode size={42} strokeWidth={1.4} />
            </div>
          </div>
          <div className="float-chip chip-a"><span className="dot" /> 3/3 documents verified</div>
          <div className="float-chip chip-b"><Banknote size={15} /> Payment settled</div>
        </div>
      </section>

      <section className="stats-strip" aria-label="Project at a glance">
        <div><strong>4</strong><span>user roles</span></div>
        <div><strong>8</strong><span>workflow states</span></div>
        <div><strong>10</strong><span>legal business forms</span></div>
        <div><strong>100%</strong><span>of transitions audited</span></div>
      </section>

      <section className="section" id="features">
        <div className="section-head">
          <span className="eyebrow">Features</span>
          <h2>Everything a licensing office needs, in one flow</h2>
          <p>A hexagonal Spring backend with aggregates, value objects and domain events, behind a typed React client.</p>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, text }) => (
            <article className="feature" key={title}>
              <span className="feature-icon"><Icon size={22} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="workflow">
        <div className="section-head">
          <span className="eyebrow">Workflow</span>
          <h2>From application to certificate in four steps</h2>
        </div>
        <ol className="flow">
          {flow.map(({ step, title, text, icon: Icon }) => (
            <li className="flow-step" key={step}>
              <span className="flow-num">{step}</span>
              <span className="feature-icon"><Icon size={20} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" id="roles">
        <div className="section-head">
          <span className="eyebrow">Roles</span>
          <h2>A dedicated workspace for every role</h2>
          <p>Each demo account signs in with the password <code>password</code>.</p>
        </div>
        <div className="roles-grid">
          {roles.map(({ role, text, key }) => (
            <Link className="role-card" key={role} to="/login" state={{ demo: `${key}@tradelicense.test` }}>
              <span className={`role-pill role-${key}`}>{role}</span>
              <p>{text}</p>
              <span className="role-card-link">Sign in as {role.toLowerCase()} <ArrowRight size={14} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div>
          <h2>See the whole pipeline in two minutes.</h2>
          <p>Sign in as a customer, submit an application, then switch roles to review and approve it.</p>
        </div>
        <Link className="button light lg" to="/login">Launch demo <ArrowRight size={18} /></Link>
      </section>

      <footer className="site-footer">
        <div className="brand">
          <BrandMark size={30} />
          <strong>TradeLicense</strong>
        </div>
        <span>Spring Boot · JPA · Spring Security · React · Redux Toolkit</span>
        <a href="https://github.com/ZeekJager/TradeLicense-Backend" target="_blank" rel="noreferrer">Source on GitHub</a>
      </footer>
    </div>
  );
}

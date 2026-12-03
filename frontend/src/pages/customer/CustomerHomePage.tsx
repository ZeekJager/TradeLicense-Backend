import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, FilePen, FilePlus2, FileText, Hourglass, RefreshCcw, XCircle } from 'lucide-react';
import { useAppSelector } from '../../app/hooks';
import { Card } from '../../components/ui/Card';
import { EmptyState, LoadingState } from '../../components/ui/StateViews';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useListApplicationsQuery } from '../../services/applicationsApi';
import { useMyTradeLicensesQuery } from '../../services/licensesApi';
import { ApplicationStatus, LicenseStatus } from '../../types/domain';

const actions = [
  { to: '/customer/apply', title: 'New application', text: 'Start a trade license application and upload the required documents.', tone: 'primary', icon: FilePlus2 },
  { to: '/customer/update', title: 'Update license', text: 'Edit the allowed details of an issued license.', tone: 'accent', icon: FilePen },
  { to: '/customer/renew', title: 'Renew license', text: 'Extend the validity period of an active license.', tone: 'warning', icon: RefreshCcw },
  { to: '/customer/cancel', title: 'Cancel license', text: 'Cancel an active license you no longer need.', tone: 'danger', icon: XCircle }
];

const IN_PROGRESS = [ApplicationStatus.DRAFT, ApplicationStatus.PENDING_REVIEW, ApplicationStatus.PENDING_APPROVAL, ApplicationStatus.RETURNED_FOR_ADJUSTMENT];

export function CustomerHomePage() {
  const user = useAppSelector((state) => state.auth.user);
  const { data: applications = [], isLoading: loadingApplications } = useListApplicationsQuery();
  const { data: licenses = [], isLoading: loadingLicenses } = useMyTradeLicensesQuery();

  if (loadingApplications || loadingLicenses) {
    return <LoadingState />;
  }

  const firstName = user?.fullName?.split(' ')[0] ?? 'there';
  const inProgress = applications.filter((application) => IN_PROGRESS.includes(application.status)).length;
  const active = licenses.filter((license) => license.status === LicenseStatus.ACTIVE).length;

  return (
    <div className="page-stack">
      <section className="dashboard-hero">
        <div>
          <span className="eyebrow">Customer workspace</span>
          <h1>Hello, {firstName} 👋</h1>
          <p>Apply for new licenses, manage the ones you hold, and follow every application through review.</p>
        </div>
        <Link className="button primary" to="/customer/apply"><FilePlus2 size={18} /> New application</Link>
      </section>

      <div className="metric-grid">
        <div className="metric"><span className="feature-icon"><FileText size={20} /></span><div><span className="metric-value">{applications.length}</span><small>Applications</small></div></div>
        <div className="metric"><span className="feature-icon amber"><Hourglass size={20} /></span><div><span className="metric-value">{inProgress}</span><small>In progress</small></div></div>
        <div className="metric"><span className="feature-icon green"><BadgeCheck size={20} /></span><div><span className="metric-value">{active}</span><small>Active licenses</small></div></div>
      </div>

      <div className="action-card-grid">
        {actions.map(({ to, title, text, tone, icon: Icon }) => (
          <Link key={to} className={`action-card ${tone}`} to={to}>
            <span className="action-icon"><Icon size={20} /></span>
            <span>{title}</span>
            <p>{text}</p>
            <ArrowRight className="action-arrow" size={18} aria-hidden />
          </Link>
        ))}
      </div>

      <div className="content-grid">
        <Card title="Recent applications">
          {applications.length === 0 ? (
            <EmptyState label="No applications yet. Start one above." />
          ) : (
            <div className="record-list">
              {applications.slice(0, 4).map((application) => (
                <div className="record static" key={application.applicationId}>
                  <strong>{application.tradeName}</strong>
                  <span>{application.tradeLicenseType} · {application.commodity}</span>
                  <StatusBadge status={application.status} />
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card title="Issued licenses">
          {licenses.length === 0 ? (
            <EmptyState label="No license issued yet." />
          ) : (
            <div className="record-list">
              {licenses.slice(0, 4).map((license) => (
                <Link className="record" key={license.licenseId} to={`/verify?id=${license.licenseId}`}>
                  <strong>{license.licenseNumber}</strong>
                  <span>{license.tradeName}</span>
                  <span>{license.tradeLicenseType} · {license.commodity}</span>
                  <span className={`status-badge ${license.status === LicenseStatus.ACTIVE ? 'status-license_issued' : 'status-cancelled'}`}>
                    <i aria-hidden />{license.status.toLowerCase()}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

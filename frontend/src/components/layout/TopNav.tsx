import { useLocation, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useAppSelector } from '../../app/hooks';
import { useLogoutMutation } from '../../services/authApi';

const PAGE_TITLES: [string, string][] = [
  ['/customer/apply', 'New application'],
  ['/customer/update', 'Update license'],
  ['/customer/cancel', 'Cancel license'],
  ['/customer/renew', 'Renew license'],
  ['/customer', 'Overview'],
  ['/reviewer', 'Review queue'],
  ['/approver', 'Approvals'],
  ['/admin', 'Administration']
];

function initials(name?: string) {
  if (!name) return '?';
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export function TopNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const user = useAppSelector((state) => state.auth.user);
  const [logout, { isLoading }] = useLogoutMutation();
  const title = PAGE_TITLES.find(([prefix]) => pathname.startsWith(prefix))?.[1] ?? 'Dashboard';

  async function handleLogout() {
    await logout().unwrap().catch(() => undefined);
    navigate('/login', { replace: true });
  }

  return (
    <header className="topnav">
      <div className="topnav-title">
        <span className="eyebrow">Workspace</span>
        <strong>{title}</strong>
      </div>
      <div className="topnav-user">
        {user && <span className={`role-pill role-${user.role.toLowerCase()}`}>{user.role.toLowerCase()}</span>}
        <div className="user-chip">
          <span className="avatar" aria-hidden>{initials(user?.fullName)}</span>
          <div>
            <strong>{user?.fullName}</strong>
            <small>{user?.email}</small>
          </div>
        </div>
        <button className="icon-button" type="button" onClick={handleLogout} disabled={isLoading} aria-label="Log out" title="Log out">
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}

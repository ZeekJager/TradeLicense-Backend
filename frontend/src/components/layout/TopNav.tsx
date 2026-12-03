import { Link, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useAppSelector } from '../../app/hooks';
import { useLogoutMutation } from '../../services/authApi';
import { BrandMark } from '../ui/BrandMark';
import { ServiceBar } from './ServiceBar';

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
  const user = useAppSelector((state) => state.auth.user);
  const [logout, { isLoading }] = useLogoutMutation();

  async function handleLogout() {
    await logout().unwrap().catch(() => undefined);
    navigate('/login', { replace: true });
  }

  return (
    <header className="app-header">
      <ServiceBar />
      <div className="topnav">
        <Link to="/" className="brand">
          <BrandMark />
          <div>
            <strong>TradeLicense</strong>
            <small>Business licensing e-service</small>
          </div>
        </Link>
        <div className="topnav-user">
          {user && <span className={`role-pill role-${user.role.toLowerCase()}`}>{user.role.toLowerCase()}</span>}
          <div className="user-chip">
            <span className="avatar" aria-hidden>{initials(user?.fullName)}</span>
            <div>
              <strong>{user?.fullName}</strong>
              <small>{user?.email}</small>
            </div>
          </div>
          <button className="icon-button" type="button" onClick={handleLogout} disabled={isLoading} aria-label="Log out">
            <LogOut size={18} aria-hidden />
            <span>Log out</span>
          </button>
        </div>
      </div>
    </header>
  );
}

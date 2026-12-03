import { NavLink } from 'react-router-dom';
import {
  BadgeCheck,
  FilePlus2,
  FilePen,
  LayoutDashboard,
  RefreshCcw,
  ScanSearch,
  ShieldCheck,
  Stamp,
  type LucideIcon
} from 'lucide-react';
import { useAppSelector } from '../../app/hooks';
import { UserRole } from '../../types/domain';
import { BrandMark } from '../ui/BrandMark';

type NavItem = { to: string; label: string; icon: LucideIcon; roles: UserRole[]; end?: boolean };

const CUSTOMER_ROLES = [UserRole.CUSTOMER, UserRole.LICENSEE, UserRole.ADMIN];

const navGroups: { label: string; items: NavItem[] }[] = [
  {
    label: 'My licenses',
    items: [
      { to: '/customer', label: 'Overview', icon: LayoutDashboard, roles: CUSTOMER_ROLES, end: true },
      { to: '/customer/apply', label: 'New application', icon: FilePlus2, roles: CUSTOMER_ROLES },
      { to: '/customer/update', label: 'Update license', icon: FilePen, roles: CUSTOMER_ROLES },
      { to: '/customer/renew', label: 'Renew license', icon: RefreshCcw, roles: CUSTOMER_ROLES }
    ]
  },
  {
    label: 'Workflow',
    items: [
      { to: '/reviewer', label: 'Review queue', icon: ScanSearch, roles: [UserRole.REVIEWER, UserRole.ADMIN] },
      { to: '/approver', label: 'Approvals', icon: Stamp, roles: [UserRole.APPROVER, UserRole.ADMIN] },
      { to: '/admin', label: 'Administration', icon: ShieldCheck, roles: [UserRole.ADMIN] }
    ]
  },
  {
    label: 'Public',
    items: [
      { to: '/verify', label: 'Verify a license', icon: BadgeCheck, roles: Object.values(UserRole) }
    ]
  }
];

export function Sidebar() {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <aside className="sidebar" aria-label="Main navigation">
      <NavLink to="/" className="brand">
        <BrandMark />
        <div>
          <strong>TradeLicense</strong>
          <small>Workflow suite</small>
        </div>
      </NavLink>

      <nav className="nav-list">
        {navGroups.map((group) => {
          const items = group.items.filter((item) => user && item.roles.includes(user.role));
          if (items.length === 0) return null;
          return (
            <div className="nav-group" key={group.label}>
              <span className="nav-group-label">{group.label}</span>
              {items.map(({ to, label, icon: Icon, end }) => (
                <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                  <Icon size={18} strokeWidth={2} aria-hidden />
                  <span>{label}</span>
                </NavLink>
              ))}
            </div>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-tip">
          <strong>End-to-end pipeline</strong>
          <p>Apply → review → approve → issue. Every step is audited.</p>
        </div>
      </div>
    </aside>
  );
}

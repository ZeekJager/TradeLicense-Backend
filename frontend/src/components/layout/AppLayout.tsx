import { Link, Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';
import { pageTitleFor } from './pageTitles';

export function AppLayout() {
  const { pathname } = useLocation();

  return (
    <div className="app-frame">
      <TopNav />
      <div className="app-shell">
        <Sidebar />
        <main className="page-container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Start</Link>
            <span aria-hidden>›</span>
            <span aria-current="page">{pageTitleFor(pathname)}</span>
          </nav>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';

export function ServiceBar() {
  return (
    <div className="service-bar">
      <div className="service-bar-inner">
        <span>TradeLicense e-service · demo environment</span>
        <Link to="/verify">Verify a license</Link>
      </div>
    </div>
  );
}

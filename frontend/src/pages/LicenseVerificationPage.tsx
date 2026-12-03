import { FormEvent, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BadgeCheck, Search, ShieldAlert } from 'lucide-react';
import { BrandMark } from '../components/ui/BrandMark';
import { useLazyVerifyTradeLicenseQuery } from '../services/licensesApi';

export function LicenseVerificationPage() {
  const [params, setParams] = useSearchParams();
  const [licenseId, setLicenseId] = useState(params.get('id') ?? '');
  const [verify, { data, isFetching, error }] = useLazyVerifyTradeLicenseQuery();

  useEffect(() => {
    const id = params.get('id');
    if (id) verify(id);
  }, [params, verify]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const id = licenseId.trim();
    if (id) setParams({ id });
  }

  const active = data?.status === 'ACTIVE';

  return (
    <div className="verify-page">
      <div className="hero-bg" aria-hidden>
        <span className="blob one" />
        <span className="blob two" />
        <span className="grid-lines" />
      </div>

      <header className="landing-nav">
        <Link to="/" className="brand">
          <BrandMark />
          <strong>TradeLicense</strong>
        </Link>
        <Link className="button ghost" to="/login">Sign in</Link>
      </header>

      <main className="verify-main">
        <span className="hero-badge"><BadgeCheck size={14} /> Public registry</span>
        <h1>Verify a <span className="gradient-text">trade license</span></h1>
        <p className="muted">Paste a license ID to confirm who holds it, what it covers and whether it is still valid.</p>

        <form className="verify-search" onSubmit={handleSubmit}>
          <Search size={20} aria-hidden />
          <label className="sr-only" htmlFor="license-id">Trade license ID</label>
          <input
            id="license-id"
            placeholder="e.g. 3f2b1c9e-…"
            value={licenseId}
            onChange={(event) => setLicenseId(event.target.value)}
          />
          <button className="button primary" type="submit" disabled={isFetching || !licenseId.trim()}>
            {isFetching ? 'Checking…' : 'Verify'}
          </button>
        </form>

        {error && !isFetching && (
          <div className="verify-result invalid" role="alert">
            <ShieldAlert size={28} />
            <div>
              <strong>No license found</strong>
              <p>Check the ID and try again. Only issued licenses appear in the registry.</p>
            </div>
          </div>
        )}

        {data && !error && (
          <article className={`certificate ${active ? 'valid' : 'inactive'}`}>
            <div className="certificate-head">
              <BrandMark size={38} />
              <div>
                <small>Trade license certificate</small>
                <strong>{data.licenseNumber}</strong>
              </div>
              <span className={`status-badge ${active ? 'status-license_issued' : 'status-cancelled'}`}>
                <i aria-hidden />{data.status.toLowerCase()}
              </span>
            </div>
            <dl className="certificate-grid">
              <div><dt>Trade name</dt><dd>{data.tradeName}</dd></div>
              <div><dt>Holder</dt><dd>{data.fullName}</dd></div>
              <div><dt>TIN</dt><dd>{data.tinNumber}</dd></div>
              <div><dt>License type</dt><dd>{data.tradeLicenseType}</dd></div>
              <div><dt>Commodity</dt><dd>{data.commodity}</dd></div>
              <div><dt>Valid</dt><dd>{formatDate(data.validFrom)} – {formatDate(data.validTo)}</dd></div>
            </dl>
          </article>
        )}
      </main>
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(value));
}

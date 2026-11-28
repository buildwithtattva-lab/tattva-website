import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <header className="wrap page-head" style={{ minHeight: '60svh' }}>
      <h1>This page isn't here</h1>
      <p>The link may be old. The events page has everything coming up and every past event.</p>
      <div className="btn-row" style={{ marginTop: 32 }}>
        <Link className="btn btn--primary" to="/events">See events</Link>
        <Link className="btn btn--soft" to="/">Go to the home page</Link>
      </div>
    </header>
  );
}

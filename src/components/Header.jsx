export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <a className="brand" href="#overview">
          <span className="brand-mark" aria-hidden="true">S</span>
          SpendTrack
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a className="nav-link" href="#overview">Overview</a>
          <a className="nav-link" href="#transactions">Transactions</a>
        </nav>
      </div>
    </header>
  )
}

import './Header.css'

const Header = () => {
  return (
    <header className="site-header">
      <div className="brand">
        <div className="brand-logo">🎬</div>
        <div>
          <h1>MovieHub</h1>
          <p>Book your show in seconds</p>
        </div>
      </div>
      <nav className="site-nav">
        <a href="#movies">Movies</a>
        <a href="#booking">Booking</a>
        <a href="#support">Support</a>
      </nav>
    </header>
  )
}

export default Header

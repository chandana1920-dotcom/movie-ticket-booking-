import './Footer.css'

const Footer = () => {
  return (
    <footer className="site-footer" id="support">
      <div>
        <p>© {new Date().getFullYear()} MovieHub. All rights reserved.</p>
        <p>Need help? Email <a href="mailto:support@moviehub.com">support@moviehub.com</a></p>
      </div>
      <div className="footer-links">
        <a href="#movies">Movies</a>
        <a href="#booking">Booking</a>
        <a href="https://example.com/terms" target="_blank" rel="noreferrer">Terms</a>
      </div>
    </footer>
  )
}

export default Footer

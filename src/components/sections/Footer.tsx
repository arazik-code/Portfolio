export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-container">
        <div className="footer-top">
          <div>
            <p className="footer-tagline-fr">
              « L&apos;IA qui est vraiment sécurisée — et vraiment mise en production. »
            </p>
            <p className="footer-tagline-en">Safe AI. Shipped AI.</p>
          </div>

          <ul className="footer-nav">
            <li><a href="#services">Services</a></li>
            <li><a href="#method">Méthode</a></li>
            <li><a href="#proof">Preuves</a></li>
            <li><a href="#founder">À propos</a></li>
          </ul>
        </div>

        <div className="footer-bottom">
          <div className="footer-contact">
            <a href="mailto:hello@aegix.io">hello@aegix.io</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <span>Built in Morocco · Serving francophone Europe</span>
          </div>
          <p className="footer-legal">© 2026 AEGIX · Aymane Razik</p>
        </div>
      </div>
    </footer>
  )
}

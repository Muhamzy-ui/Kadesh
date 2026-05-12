import { Link } from 'react-router-dom';
import { Zap, Camera, MessageCircle, PlayCircle, Mail, Phone, MapPin } from 'lucide-react';
import '../styles/footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer__top container">
        {/* Brand */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <Zap size={18} /> KADESH
          </Link>
          <p className="footer__tagline">
            Wear the spirit. Live the game. Premium jerseys crafted for champions who refuse to settle.
          </p>
          <div className="footer__social">
            <a href="#" aria-label="Instagram" className="footer__social-link"><Camera size={18} /></a>
            <a href="#" aria-label="Twitter" className="footer__social-link"><MessageCircle size={18} /></a>
            <a href="#" aria-label="YouTube" className="footer__social-link"><PlayCircle size={18} /></a>
          </div>
        </div>

        {/* Links */}
        <div className="footer__col">
          <h4 className="footer__col-title">Shop</h4>
          <ul className="footer__links">
            <li><Link to="/shop">All Jerseys</Link></li>
            <li><Link to="/shop">Football</Link></li>
            <li><Link to="/shop">Basketball</Link></li>
            <li><Link to="/customize">Custom Kits</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__col-title">Brand</h4>
          <ul className="footer__links">
            <li><Link to="/about">Our Story</Link></li>
            <li><Link to="/about">Team</Link></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Press</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__col-title">Contact</h4>
          <ul className="footer__contact">
            <li><Mail size={14} /><span>hello@kadesh.ng</span></li>
            <li><Phone size={14} /><span>+234 800 KADESH</span></li>
            <li><MapPin size={14} /><span>Lagos, Nigeria</span></li>
          </ul>
          {/* Newsletter */}
          <div className="footer__newsletter">
            <input type="email" placeholder="Your email" className="footer__email-input" />
            <button className="btn btn-primary footer__sub-btn">Subscribe</button>
          </div>
        </div>
      </div>

      <div className="footer__bottom container">
        <p>© {year} Kadesh Jersey. All rights reserved.</p>
        <div className="footer__bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms</a>
          <a href="#">Shipping</a>
        </div>
      </div>
    </footer>
  );
}

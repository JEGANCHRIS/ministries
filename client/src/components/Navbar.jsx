import React from 'react';
import { Link } from 'react-router-dom';
import { Cross, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          <Cross className="inline-block mr-2" /> Jesus Ministries
        </Link>
        
        {/* Only show Hamburger when closed. X is inside the menu now. */}
        {!isOpen && (
          <button className="menu-toggle" onClick={toggleMenu} aria-label="Open navigation">
            <Menu size={28} />
          </button>
        )}

        <div className={`nav-overlay ${isOpen ? 'active' : ''}`} onClick={closeMenu}></div>

        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          {/* Internal Close Button for Mobile */}
          <li className="mobile-close-wrapper">
             <button className="close-menu-btn" onClick={closeMenu} aria-label="Close navigation">
               <X size={28} />
             </button>
          </li>

          <li><Link to="/" onClick={closeMenu}>Home</Link></li>
          <li><Link to="/about" onClick={closeMenu}>About</Link></li>
          <li><Link to="/sermons" onClick={closeMenu}>Sermons</Link></li>
          <li><Link to="/events" onClick={closeMenu}>Events</Link></li>
          <li><Link to="/prayer" onClick={closeMenu}>Prayer</Link></li>
          <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

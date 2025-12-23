import React, { useState } from 'react';
import { PersonIcon, CartIcon, SearchIcon, HamburgerIcon, CloseIcon } from './Icons';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsMenuOpen(false);

    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <header>
      <div className="nav">
        <div className="logo">
          <h1>Feane</h1>
        </div>

        <div className="hamburger" onClick={toggleMenu}>
          {isMenuOpen ? <CloseIcon /> : <HamburgerIcon />}
        </div>

        <nav className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          <ul>
            <li><a href="#home" onClick={(e) => handleNavClick(e, 'home')}>Home</a></li>
            <li><a href="#Menu" onClick={(e) => handleNavClick(e, 'Menu')}>Menu</a></li>
            <li><a href="#about" onClick={(e) => handleNavClick(e, 'about')}>About</a></li>
            <li><a href="#book-table" onClick={(e) => handleNavClick(e, 'book-table')}>Book Table</a></li>
          </ul>
        </nav>


        <div className="btn">
          <PersonIcon />
          <CartIcon />
          <SearchIcon />
          <button>Order online</button>
        </div>
      </div>

      <div className="contact" id="home">
        <h1>Fast Food Restaurant</h1>
        <p>
          Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad
          mollitia laborum quam quisquam esse error unde. Tempora ex doloremque,
          labore, sunt repellat dolore, iste magni quos nihil ducimus libero ipsam.
        </p>
        <div className="btn1">
          <button onClick={(e) => handleNavClick(e, 'Menu')}>Order Now</button>
        </div>
      </div>
    </header>
  );
};

export default Header;

const Navbar = () => {
  return (
    <header className="header">
      <div className="container">
        <nav className="navbar">
          <a href="/" className="navbar__logo">
            Goran Kolar
          </a>
          <ul className="navbar__menu">
            <li className="navbar__item">
              <a href="#home" className="navbar__link">
                Home
              </a>
            </li>
            <li className="navbar__item">
              <a href="#about" className="navbar__link">
                About
              </a>
            </li>
            <li className="navbar__item">
              <a href="#projects" className="navbar__link">
                Projects
              </a>
            </li>
            <li className="navbar__item">
              <a href="#contacts" className="navbar__link">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

import { useState } from 'react';
import './Head.css';
import logo from '../../assets/noor-logo.png';

const Navbar = () => {
  const [showOffcanvas, setShowOffcanvas] = useState(false);

  const toggleOffcanvas = () => {
    setShowOffcanvas(!showOffcanvas);
  };

  return (
    <>
      {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm sticky-top">
        <div className="container d-flex justify-content-center align-items-center text-center">
          {/* Logo/Image on the left */}
          <a className="navbar-brand" href="#">
            <img src={logo} alt="Logo" width="30" height="30" className="d-inline-block align-top rounded-circle me-2"/>
            <span className="fw-bold fs-5 text-dark lh-base" style={{color:'#FFD700'}}>NOOR RUG CREATION</span>
          </a>

          {/* Mobile toggle button */}
          <button className="navbar-toggler"type="button"onClick={toggleOffcanvas}aria-expanded={showOffcanvas}aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Desktop menu - right side */}
          <div className="collapse navbar-collapse justify-content-end">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link active" href="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">About</a>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="navbarDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Categories
                </a>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                  <li><a className="dropdown-item" href="#">Category 1</a></li>
                  <li><a className="dropdown-item" href="#">Category 2</a></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><a className="dropdown-item" href="#">All Categories</a></li>
                </ul>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Offcanvas menu for mobile */}
      <div
        className={`offcanvas offcanvas-end ${showOffcanvas ? 'show' : ''}`}
        tabIndex="-1"
        id="offcanvasNavbar"
        aria-labelledby="offcanvasNavbarLabel"
        style={{ visibility: showOffcanvas ? 'visible' : 'hidden' }}
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="offcanvasNavbarLabel">
            <img src={logo}alt="Logo" width="30" height="30" className="d-inline-block align-top rounded-circle me-2"/>
            <span className="fw-bold">NOOR RUG CREATION</span>
          </h5>
          <button
            type="button"
            className="btn-close"
            onClick={toggleOffcanvas}
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
            <li className="nav-item">
              <a className="nav-link active" href="#" onClick={toggleOffcanvas}>Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#" onClick={toggleOffcanvas}>About</a>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="offcanvasDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Categories
              </a>
              <ul className="dropdown-menu" aria-labelledby="offcanvasDropdown">
                <li><a className="dropdown-item" href="#">Category 1</a></li>
                <li><a className="dropdown-item" href="#">Category 2</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><a className="dropdown-item" href="#">All Categories</a></li>
              </ul>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#" onClick={toggleOffcanvas}>Contact</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Backdrop when offcanvas is open */}
      {showOffcanvas && (
        <div
          className="offcanvas-backdrop fade show"
          onClick={toggleOffcanvas}
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1040 }}
        ></div>
      )}
    </>
  );
};

export default Navbar;
import React from 'react';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
function NAvbar() {
    return ( 
        <div>
          <header>
            <nav className="navbar navbar-expand-lg navbar-light bg-light">
              <div className="container">
<a className="navbar-brand" href="/">
 <img
  src="media/images/logo.svg"
  alt="Logo"
  style={{ width: "130px", height: "auto" }}
/>
</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                  <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                  <ul className="navbar-nav ms-auto">
                    <li className="nav-item">
                      <a className="nav-link" href="/home">Home</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="/about">About</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="/services">Services</a>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="/contact">Contact</a>
                    </li>
                     <li className="nav-item">
                     <IconButton size="small" edge="start" color="inherit" aria-label="menu p">
                 <MenuIcon />
                     </IconButton>
                    </li>
                  </ul>
                </div>
              </div>
            </nav>
          </header>
        </div>
     );
}

export default NAvbar;
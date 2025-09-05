import React from 'react'
import Logo from '../assets/sqf-light-logo.png'

const Nav = () => {
  return (
    <>
      <nav className="navbar navbar-dark sticky-top ">
    <div className="container-fluid text-dark">
      <img className="logo ms-5" src={Logo} alt="Logo"/>
     
      <ul className="navbar-nav flex-row d-none d-lg-flex ms-auto me-5">
        <li className="nav-item me-5">
          <a className="nav-link active" aria-current="page" href="/index/index.html">Home</a>
        </li>

        <li className="nav-item dropdown me-5">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Get Involved
          </a>
          <ul className="dropdown-menu dropdown-menu-white ">
            <li><a className="dropdown-item" href="#">Action</a></li>
            <li><a className="dropdown-item" href="#">Another action</a></li>
            <li><a className="dropdown-item" href="#">Something else here</a></li>
          </ul>
        </li>
        <li className="nav-item dropdown me-5">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Our Project
          </a>
          <ul className="dropdown-menu dropdown-menu-white">
            <li><a className="dropdown-item" href="#">Action</a></li>
            <li><a className="dropdown-item" href="#">Another action</a></li>
            <li><a className="dropdown-item" href="#">Something else here</a></li>
          </ul>
        </li>

        <li className="nav-item me-5">
          <a className="nav-link " href="/index/about.html">About</a>
        </li>
        <li className="nav-item me-5">
          <a className="nav-link" href="/index/Blog.html">Blog</a>
        </li>
        <li className="nav-item me-5">
          <a className="nav-link" href="#">Gallary</a>
        </li>
        <li className="nav-item me-5">
          <a className="nav-link" href="/index/contact.html">Contact</a>
        </li>
      </ul>

     
      <button className="navbar-toggler d-lg-none" type="button" data-bs-toggle="offcanvas"
        data-bs-target="#offcanvasDarkNavbar" aria-controls="offcanvasDarkNavbar" aria-label="Toggle navigation">
        <span> <i className="fas fa-bars text-dark bg-white"></i>
        </span>
      </button>

    
      <div className="offcanvas offcanvas-end  text-bg-dark" tabindex="-1" id="offcanvasDarkNavbar"
        aria-labelledby="offcanvasDarkNavbarLabel">
        <div className="offcanvas-header">

          <button type="button" className="btn-close btn-close-dark " data-bs-dismiss="offcanvas"
            aria-label="Close"></button>
        </div>
        <div className="offcanvas-body">
          <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Link</a>
            </li>
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown"
                aria-expanded="false">Dropdown</a>
              <ul className="dropdown-menu dropdown-menu-dark">
                <li><a className="dropdown-item" href="#">Action</a></li>
                <li><a className="dropdown-item" href="#">Another action</a></li>

                <li><a className="dropdown-item" href="#">Something else here</a></li>
              </ul>
            </li>
          </ul>

        </div>
      </div>
    </div>
  </nav>
    </>
  )
}

export default Nav
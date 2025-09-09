import React from 'react'
import {Navbar, Container, Nav,} from "react-bootstrap"
import Image from '../Images/Aledoylogo.png'



function NavbarComponent() {

  return (
    <nav style={{marginLeft: "20px", padding: "42.47px" }} className="navbar navbar-expand-lg ">
    <div style={{display: "flex", alignItems: "center"}} className="containerfluid">
      <img src={Image} alt="logo" style={{marginRight: "278px"}}/>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul style={{display: "flex"}} className="navbar-nav">
          <li style={{marginLeft:"40px"}} class="nav-item">
            <a className="nav-link active" aria-current="page" href="#">The Academy</a>
          </li>
          <li style={{marginLeft:"40px"}} className="nav-item">
            <a className="nav-link" href="#">Courses</a>
          </li>
          <li style={{marginLeft:"40px"}} className="nav-item">
            <a className="nav-link" href="#">Facility</a>
          </li>
          <li style={{marginLeft:"40px"}} className="nav-item">
            <a className="nav-link" href="#">Student Portfolio</a>
          </li>
          <li style={{marginLeft:"40px"}} className="nav-item">
            <a className="nav-link" href="#">FAQs</a>
          </li>
          <li style={{marginLeft:"40px"}} className="nav-item">
            <a className="nav-link" href="#">Contact</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
  )
}

export default NavbarComponent

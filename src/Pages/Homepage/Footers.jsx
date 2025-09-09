import React from 'react'
import { Container, Row, Col} from 'react-bootstrap'
import logo from "../Images/Aledoylogo.png"

function Footers() {
  return (
    <div style={{marginLeft:"40px", marginTop:"80px"}}>
      <Container fluid>
        <Row>
        <Col md={2}>
        <img src={logo} alt="footer-logo" />  
        </Col>
        <Col md={2}>
          <div>
            <h5 style={{fontSize:"16px", color:"#D9D9D9"}}>Quicklinks</h5>
          </div>
          <div style={{fontSize:"14px"}}>
            <p>The Academy</p>
            <p>Facility</p>
            <p>FAQs</p>
            <p>Contact</p>
          </div>
        </Col>
        <Col md={2}>
          <div>
            <h5 style={{fontSize:"16px", color:"#D9D9D9"}}>Courses</h5>
          </div>
          <div style={{fontSize:"14px"}} >
            <p >Web Design Frontend</p>
            <p>Product Design (UI/UX)</p>
            <p>Data Science</p>
            <p>Python</p>
          </div>
        </Col>
        <Col md={3}>
          <div>
            <h5 style={{fontSize:"16px", color:"#D9D9D9"}}>Contacts</h5>
          </div>
          <div style={{fontSize:"14px"}}>
            <p> <span style={{color:"red", marginRight:"4px"}}> <i className="bi bi-geo-alt"></i></span>Abbey Mortgage Bank Building 51 Okota Road, Chemist Bus Stop, Okota-Isolo Lagos, Nigeria</p>
            <p> <span style={{color:"red",  marginRight:"4px"}}> <i className="bi bi-envelope"></i></span>training@aledoyacademy.com</p>
            <p><span style={{color:"red",  marginRight:"4px"}}> <i className="bi bi-telephone"></i></span>(+234) 913 597 1419</p>
          </div>
        </Col>
        <Col md={3}>
          <div>
            <h5 style={{fontSize:"16px", color:"#D9D9D9"}}>Join our newsletter</h5>
          </div>
          <div>
            <input style={{borderRadius:"30px", width:"50%", fontSize:"14px", padding:"5px 5px", marginRight:"5px"}} type='email' placeholder='Email Address'/>
            <button style={{borderRadius:"30px", width:"20%", padding:"5px 5px", fontSize:"14px", backgroundColor:"red", color:"white", borderStyle:"none"}}>Submit</button>
          </div>
        </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Footers
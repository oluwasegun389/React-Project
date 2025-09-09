import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'

function Sectionprops2({image, title, heading, paragraph, btn}) {
    return (
    <div>
      <Container>
      <Row style={{justifyContent:"center", marginLeft:"100px", margin:"70px" }}>
        <Col md={6} className="text-center text-md-start">
        <h5 style={{color:"red", fontSize:"13px"}}>{title}</h5>
        <h3 style={{fontSize:"40px", fontWeight:"600"}}>{heading}</h3>
        <p>{paragraph}</p>
        <button style={{backgroundColor:"red", color:"white", borderRadius:"30px", borderStyle:"none", padding:"9px 40px"}}>{btn}</button>
        </Col>        
        <Col md={6}><img src={image} alt="frontend-image" className="d-flex justify-content-center" />
        </Col>
      </Row>
    </Container>
    </div>
  )
}

export default Sectionprops2
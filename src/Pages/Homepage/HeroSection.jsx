import React from 'react'
import { Container, Row, Col} from 'react-bootstrap'
import image from "../Images/Banner-img.png"
import bgimage from "../Images/banner-backgroundimage.png"

function HeroSection() {
  return (
  <>
  <div style={{backgroundImage: `url(${bgimage})`, backgroundPosition: "center",backgroundRepeat:"no-repeat", backgroundSize:"cover", marginLeft:"50px", marginTop:"-130px"}}>
    <Container fluid>
    <Row>
      <Col md={6}>
      <h2 style={{
        marginTop:"150px",
        fontWeight:"1200",
        fontSize: "48px",
        lineHeight:"66px"
      }}>Take control of <br /> your <span style={{color: "red"}}>future</span> with <br /> amazing Courses </h2>
      <p className='mt-5 fs-30px'>Lorem ipsum dolor, sit amet icing elit. Ex, tenetur! <br />
      Lorem ipsum dolor sit amet consectetur.</p>
      <div className='mt-4'>
        <button style={{backgroundColor: "red", color:'white', borderRadius:"30px", padding:"10px 54px", borderStyle:"none", }}>APPLY</button>
        <button style={{backgroundColor: "transparent", color:'black', borderRadius:"30px", padding:"10px 44px", borderStyle:"1px black", marginLeft:"10px" }}>COURSES</button>
      </div>
      </Col>
      <Col md={6}>
      <img src={image} alt="hero-image" style={{marginTop:"90px"}}/>
      </Col>
    </Row>
    </Container>
    </div>
  </>
  )
}

export default HeroSection
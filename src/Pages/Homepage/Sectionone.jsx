import React from 'react'
import { Container, Row, Col} from 'react-bootstrap'
import image1 from "../Images/section1/graduation-hat.png"
import image2 from "../Images/section1/team.png"
import image3 from "../Images/section1/event.png"
import image4 from "../Images/section1/division1.png"

function Sectionone() {

  const Expertise = [
    {    
      image: image1,
      text1: "Graduates",
      text2: "104"
    },
    {
      image: image2,
      text1: "Certified Staff",
      text2: "12"
    },
    {
      image: image3,
      text1: "Since",
      text2: "2013"
    },
    {
      image: image4,
      text1: "Retained",
      text2: "27"
    },
  ]


  return (
  <Container>
    <Row>
    {Expertise.map((E, index) => (
    <Col style={{textAlign:"center",margin:"70px", justifyContent:"center"}} key={E.id}>
    <img src={E.image} alt="Expertise-img" />
    <p>{E.text1}</p>
    <p>{E.text2}</p>
    </Col>
    ))}
    </Row>
  </Container>
   
  )
}

export default Sectionone
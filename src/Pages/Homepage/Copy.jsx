import React from 'react'
import { Container, Row, Col} from 'react-bootstrap'

function Copy() {
  return (
    <div style={{marginLeft:"35px", padding:"20px"}}>
      <Container fluid>
        <Row>
          <Col md={5}>
            <div>
            <p> <span><a href=""><i className="bi bi-facebook text-dark"></i></a></span>
          <span><a href=""><i className="bi bi-instagram text-dark"></i></a></span>
          <span><a href=""><i className="bi bi-twitter-x text-dark"></i></a></span>
          <span><a href=""><i className="bi bi-linkedin text-dark"></i></a></span>
          </p>
            </div>
          </Col>
          <Col md={6}>
            <p>© 2023 Aledoy Academy. All rights reserved</p>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Copy
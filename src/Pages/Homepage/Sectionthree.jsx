import React from 'react'
import Sectionprops2 from '../components/Sectionprops2'
import image from "../Images/Product Design.png"


function Sectionthree() {
  return (
  <Sectionprops2
  image={image}
  title="COURSES"
    heading={<>Product design<br /> (UI/UX)</>} 
    paragraph={<> In this course, you will learn how to write codes that <br />
    handle how the frontend and functionality of your <br />
    website works...</>}
    btn="View more"
  />
  )
}

export default Sectionthree
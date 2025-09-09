import React from 'react'
import Sectionprops2 from '../components/Sectionprops2'
import image from "../Images/Python.png"

function Sectionfive() {
  return (
    <Sectionprops2
     image={image}
      title="COURSES"
        heading={<>Web Development
        <br /> (Python)</>} 
        paragraph={<> In this course, you will learn how to write codes that handle <br />
        how the backend and functionality of your <br />
        application works...<br />
        </>}
        btn="View more"
    />
  )
}

export default Sectionfive
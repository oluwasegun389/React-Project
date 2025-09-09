import React from 'react'
import Sectionprops1 from '../components/Sectionprops1'
import image from "../Images/DataScience.png"

function Sectionfour() {
  return (
    <Sectionprops1
     image={image}
      title="COURSES"
        heading={<>Data Science</>} 
        paragraph={<> In this course, you will learn how to write codes that <br />
        handle how the frontend and functionality of your <br />
        website works...</>}
        btn="View more"
    />
  )
}

export default Sectionfour
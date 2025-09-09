import React from 'react'
import Sectionprops1 from '../components/Sectionprops1'
import image from "../Images/Frontend.png"

function Sectiontwo() {
  return (
    <div>
    <Sectionprops1
    image={image}
    title="COURSES"
    heading={<>Web design <br /> Frontend</>}
    paragraph={<> In this course, you will learn how to write codes that <br />
    handle how the frontend and functionality of your <br />
    website works...</>}
    btn="View more"
    />
    </div>
  )
}

export default Sectiontwo
import React from 'react'

function Sectionsix() {
  return (
    <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        marginTop:"30px",
        marginBottom:"100px"
      }}>
      <h5 className='text-danger mt-3 fs-5 p-1'>ARE YOU READY?</h5>
      <h4 className='display-4 p-2 pb-3 fw-semibold'>Be a part of <span className="text-danger">our Alumni</span></h4>
      <button style={{borderRadius:"60px", padding:"8px 40px", backgroundColor:"transparent"}}>GET STARTED</button>
    </div>
  )
}

export default Sectionsix
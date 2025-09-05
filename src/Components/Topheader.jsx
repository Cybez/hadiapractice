import React from 'react'
const Topheader = () => {
  return (
    <>
   <div className="header">
    <div className="container p-3">
      <div className="row">
        <div className="col-12 col-lg-6 col-md-6 text-center text-lg-start h-1 ">
          <a href="">Home</a>
          <a href="">Gallary</a>
        </div>
        <div className="col-12 col-lg-6 col-md-6 text-center text-lg-end h-2 ">
          <a href="/https://www.youtube.com/"><i className="fa-brands fa-youtube"></i></a>
          <a href="https://www.facebook.com/"><i className="fa-brands fa-square-facebook"></i></a>
          <a href="https://www.instagram.com/"><i className="fa-brands fa-square-instagram"></i></a>
        </div>
      </div>
    </div>
  </div>
    </>
  )
}

export default Topheader
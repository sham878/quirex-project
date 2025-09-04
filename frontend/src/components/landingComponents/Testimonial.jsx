import React from 'react'

const Testimonial = () => {
  return (
   
      <>

<div className="row py-5 background ">
  <div className="text-center ">
      <div className="tagline ">Our Testimonial</div>
      <h2 className="section-title">Clients Feedback</h2>
    </div>
     <div  data-aos="zoom-out-left"className="col-sm-10 mx-auto ">
        <div className="row py-3">
           <div className='col-sm-4 '>
            <div className='card border border-0 shadow-lg mx-auto rounded-3 p-3 feedcard w-76 pb-3'>
              <span className='feedtop'><img src='/img/testimonial1.png'/></span>
              <p className='px-3 feedtext'>
                “I listed my home with them and got a great deal within days. Their marketing and negotiation skills are truly outstanding. Couldn't be happier!"</p>
              <div className='row g-0'>
                <div className='col-4'>
                  <img src='/img/1.jpg_1.jpeg' className='img-fluid feedimg' />
                </div>
                <div className='col-8'>
                  <span>
                    <b>Jacob William</b><br/>
                    <p className='color1'>SELLING AGENTS</p>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div  data-aos="zoom-out-up"className='col-sm-4 '>
            <div className='card border border-0 shadow-lg mx-auto rounded-3 p-3 feedcard w-76 pb-3'>
              <span className='feedtop'><img src='/img/testimonial1.png'/></span>
              <p className='px-3 feedtext'>
                “Thanks to your team, I found the perfect home for my family. The process was smooth, professional, and stress-free. Highly recommend to anyone house-hunting!”.</p>
              <div className='row g-0'>
                <div className='col-4'>
                  <img src='/img/2.jpg_1.jpeg' className='img-fluid feedimg' />
                </div>
                <div className='col-8'>
                  <span>
                    <b>Kelian Anderson</b><br/>
                    <p className='color1'>SELLING AGENTS</p>
                  </span>
                </div>
              </div>
            </div>
          </div>
        <div  data-aos="zoom-out-right" className='col-sm-4 '>
            <div className='card border border-0 shadow-lg mx-auto rounded-3 p-3 feedcard w-76 pb-3'>
              <span className='feedtop'><img src='/img/testimonial1.png'/></span>
              <p className='px-3 feedtext'>
                “I needed a rental flat urgently and they helped me get a clean and affordable place in no time. Very cooperative and responsive service! Client Satisfaction is always my top priority".</p>
              <div className='row g-0'>
                <div className='col-4'>
                  <img src='/img/3.jpg_2.jpeg' className='img-fluid feedimg' />
                </div>
                <div className='col-8'>
                  <span>
                    <b>Adam Joseph</b><br/>
                    <p className='color1'>SELLING AGENTS</p>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
</div>
 
  



    </>

  )
}

export default Testimonial

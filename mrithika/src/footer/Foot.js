import React from 'react'
import './Foot.css'
import img38 from '../images/img38.jpg'
import img39 from '../images/img39.png'
import img40 from '../images/img40.png'
import img41 from '../images/img41.png'
import img42 from '../images/img42.png'

function Foot() {
  return (
    <div>
      
      <section class="six">
        <img src={img38} width={'1520px'}/>
        
         <div class="row8">
          <div class="col24">
           <h3 class="h7">ABOUT US</h3>
           <p class="p4">Franchise Enquiry<br></br>Our Story<br></br>Contact Us</p>
          </div>
          <div class="col25">
            <h3 class="h7">MY ACCOUNT</h3>
           <p class="p4">Track Your Order<br></br>Terms of service<br></br>Order Return</p>
          </div>
          <div class="col26">
             <h3 class="h7">SERVICE AND SUPPORT</h3>
             <p class="p4">Privacy Policy<br></br>Shipping Policy<br></br>Returns & Refunds Policy</p>
      
          </div>
         </div>
         <div class="row9">
          <div class="col27">
          <img src={img39}/>
          </div>
          <div class="col28">
               <img src={img40}/>
          </div>
          <div class="col29">
               <img src={img41}/>
          </div>
          <div class="col30">
               <img src={img42}/>
          </div>
      
         </div>
      
       </section>




    </div>
  )
}

export default Foot
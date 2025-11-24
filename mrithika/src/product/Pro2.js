import React from 'react'
import './Pro2.css'
import img48 from '../images/img48.jpg'
import img49 from '../images/img49.jpg'
import img50 from '../images/img50.jpg'
import img51 from '../images/img51.jpg'

function Pro2() {
  return (
    <div>
    <section class="nine">
        <h2 class="h12">News</h2>
        <img src={img48} width={"1350px"} height={"600px"}/>
        <h5 class="h13">Uses of Muslin Cloth for Baby: A Comprehensive ...</h5>
            <h6 class="h14">March 22, 2025</h6>
          <p class="p10">Muslin cloth is a versatile fabric that is useful for many aspects of baby care. Due to its soft texture,<br></br> breathability and lightweight nature, it is well-suited to the needs...</p>
         
    </section>
    <section class="ten">
        <div class="row12">
            <div class="col35">
           <div class="card">
  <img src={img49}/>
  <div class="card-body">
    <h5 class="card-title h14">
Buying a Baby Towel? Here's What You Need to Know!</h5>
<h5 class="h14">March 8, 2025</h5>
    <p class="card-text">Choosing the right baby towel is important for your baby's comfort and hygiene. With so many options available, it can be overwhelming for new parents to decide on which towel...</p>
  </div>
</div>


            </div>
             <div class="col36">
               <div class="card">
  <img src={img50}/>
  <div class="card-body">
    <h5 class="card-title h14">
How To Prevent Overnight Diaper Leaks For Newborns</h5>
<h5 class="h14">March 1, 2025</h5>
    <p class="card-text">From choosing the right diaper size to proper diaper placement techniques, this guide will provide tips on how to prevent overnight diaper leaks.</p>
  </div>
</div>

            </div>
        </div>
    </section>

    <section class="eleven">
        <img src={img51} width={1350} height={600}/>
        <h5 class="h13">8 Benefits of Using Organic Baby Lotion....</h5>
            <h6 class="h14">February 22, 2025</h6>
          <p class="p10">When taking care of a baby's delicate skin, it's important to consider the many benefits of using baby lotion.<br></br> Baby skin is incredibly sensitive and requires extra nourishment and protection...</p>

    </section>
    </div>
  )
}

export default Pro2
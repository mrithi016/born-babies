import React from 'react'
import './Home.css'
import img4 from '../images/img4.jpg'
import img5 from '../images/img5.jpg'
import img6 from '../images/img6.jpg'
import img7 from '../images/img7.jpg'

import img8 from '../images/img8.jpg'
import img9 from '../images/img9.png'
import img10 from '../images/img10.png'
import img12 from '../images/img12.svg'
// import img15 from '../images/img15.png'
import img11 from '../images/img11.svg'
import img13 from '../images/img13.svg'
import Mapp from '../mapping/Mapp'
import Map1 from '../mapping/Map1'
import img29 from '../images/img29.jpg'
import img30 from '../images/img30.jpg'
import img31 from '../images/img31.jpg'
import img32 from '../images/img32.jpg'
import img33 from '../images/img33.svg'
import img34 from '../images/img34.jpg'
import img35 from '../images/img35.svg'
import img36 from '../images/img36.jpg'
import img37 from '../images/img37.png'
import { Link } from 'react-router'
import { useSelector,useDispatch } from 'react-redux'
import { addToCart,deleteFromCart } from '../redux/Slice'


const Home=()=> {

    const cartitems=useSelector((state)=>state.cart.cartitems);
 
  const dispatch=useDispatch();


  const addCart=(item)=>{
    dispatch(addToCart(item))
  }
 
  const deleteCart=(item)=>{
    dispatch(deleteFromCart(item))
}
  return (
    <div className='homeparent'>
  <section class="one">
  
  <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src={img4} width={"90%"}/>
    </div>
    <div class="carousel-item">
      <img src={img5} width={"90%"}/>
    </div>
    <div class="carousel-item">
        <img src={img6} width={"90%"}/>

    </div>
     
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>

  </section>
 <section class="two">
    <img class="i1" src ={img12} width={"1522px"}/>
    <div class ="row1">
      <div class="col7">
      <img src={img7}/>
      </div>
       <div class="col8">
        <img src={img8}/>
      </div>
       <div class="col9">
        <img src={img9}/>
      </div>
       <div class="col10">
        <img src={img10}/>
      </div>
    </div>
     <Link to ="/nav3" class="b1"><h2 class="h1">0-3 <br></br>MONTHS</h2></Link>
        <h2 class="h2">3-6 <br></br>MONTHS</h2>
            <h2 class="h3">6-9 <br></br>MONTHS</h2>
                <h2 class="h4">9-12 <br></br>MONTHS</h2>

       <div class="row2">
        <div class="col11">
         <img src={img11} width={"200px"}/>
        </div>
         <div class="col12">
          <img src={img13} width={"177px"}/> 
        </div>
        </div>         

 </section>
 
 <section class="three">
  <h2 class="h5">SHOP BY CATEGORY</h2>
  <br></br>
  
  <div class="row3">
    {
      Mapp.map((item)=>(
        <div class="col13" key={item.id}>
          <div class="card">
            <img src ={item.img} width={300} height={300} alt={item.title}/>
            <div class="card-body">
              <h5 class="card-title">{item.title}</h5>
              </div>
            </div>
          </div>  

      ))
    }
  </div>

 </section>

 <section class="four">
  <h2 class="h5">NEW LAUNCHES</h2>
  <br></br>
  
  <div class="row3">
    {
      Map1.map((item)=>(
        <div class="col13" key={item.id}>
          <div class="card newarrivalcard">
            <img src ={item.img} width={300} height={300} alt={item.title}/>
            <div class="card-body">
              <h5 class="card-title">{item.title}</h5>
              <p class="card-text">₹{item.price}</p>
              
 {
                              cartitems.find(Items=>Items.id===item.id)?(
                                    <button class="btn btn-danger cartbutton" onClick={()=>deleteCart(item)} > Remove From Cart </button>)
                                    :
                                    (<button class="btn btn-danger cartbutton"  onClick={()=>addCart(item)} > Add To Cart </button>)
                              }
              </div>
            </div>
          </div>  

      ))
    }
  </div>

 </section>

 <section class="five">

  <div class="row4">

  <div class="col14">
  <img src={img29} width={'80px'}/>
  <p class="p3">Organically Sourced</p>
  </div>
  <div class="col15">
    <img src={img30} width={'80px'}/>
  <p class="p3">ECO Friendly</p>
  </div>
  <div class="col16">
      <img src={img31}  width={'80px'}/>
  <p class="p3">Trusted By Parents</p>
  </div>
  <div class="col17">
     <img src={img32}  width={'80px'}/>
  <p class="p3">Breathable Fabric</p>
  </div>

  </div>

  <div class="row5">
    <div class="col18">
    <div class="row6">
      <div class="col20">
       <img src={img33}  width={'80px'}/>
  <p class="p3">100% Muslin cloth</p>
      </div>
       <div class="col21">
         <img src={img34}  width={'80px'}/>
  <p class="p3">70 lakhs+<br></br>Trusted Customers</p>
      </div>
      </div>
      <div class="row7">
         <div class="col22">
       <img src={img35}  width={'80px'}/>
  <p class="p3">Trusted Shipping</p>
      </div>
       <div class="col23">
       <img src={img36}  width={'80px'}/>
  <p class="p3">Secure Payments</p>
      </div>
      </div>
    </div>
    



    <div class="col19">
    <img class="i4"src={img37} width={"550px"}/>
    
    </div>
  </div>

 </section>
    </div>
  )
}

export default Home
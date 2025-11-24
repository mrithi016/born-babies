import React from 'react'
import './Pro1.css';
import Map2 from '../mapping/Map2';
import { useSelector,useDispatch } from 'react-redux'
import { addToCart,deleteFromCart } from '../redux/Slice'


const Pro1=()=> {

    const cartitems=useSelector((state)=>state.cart.cartitems);
 
  const dispatch=useDispatch();


  const addCart=(item)=>{
    dispatch(addToCart(item))
  }
 
  const deleteCart=(item)=>{
    dispatch(deleteFromCart(item))
}


  return (
    <div>
     
     <section class="seven">
      <h4 class="h8">Home > Shop By Age > 0-3Months</h4>  
      <h2 class="h9">0-3Months</h2>

      <div class="row10">
        <div class="col31">
           <h4 class="h10">3 of 56 products</h4>
        </div>
        <div class="col32">
           <div class="dropdown">
  <button class="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
    Best selling
  </button>
  <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton1">
    <li><a class="dropdown-item" href="#">price,low-high</a></li>
    <li><a class="dropdown-item" href="#">price,high-low</a></li>
    <li><a class="dropdown-item" href="#">Date,old-new</a></li>
    <li><a class="dropdown-item" href="#">Date,new-old</a></li>
  </ul>
</div> 
        </div>
      </div>
     
     </section>
     <section class="eight">
       <div class="row11">
        <div class="col33">
          <p>Remove all</p>
          <button>Product type:Belt Carry Bed</button>
            
          <div class="dropdown">
  <button class="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
    Product type(1)
  </button>
  <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton1">
    <li><a class="dropdown-item" href="#">Bath Towel  (2)</a></li>
    <li><a class="dropdown-item" href="#">Belt Carry Bed (3)</a></li>
    <li><a class="dropdown-item" href="#">Bottle Wash (2)</a></li>
  </ul>
</div>
    <div class="dropdown">
  <button class="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
    Collections
  </button>
  <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton1">
    <li><a class="dropdown-item" href="#">100% Cotton (2)</a></li>
    <li><a class="dropdown-item" href="#">100% Organic Cotton (4)</a></li>
    <li><a class="dropdown-item" href="#">100% Organic Muslin Cotton(1)</a></li>
  </ul>
</div>

          
        </div>
          <div class="row11">
          {
             Map2.map((item)=>(
              <div class="col34" key={item.id}>
                 <div class="card newcard">
            <img src ={item.img} width={382} height={370} alt={item.title}/>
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
        </div> 
     </section>





    </div>
  )
}

export default Pro1
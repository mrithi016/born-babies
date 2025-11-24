import React from 'react'
import './Nav.css'
import img1 from '../images/img1.jpg'
import img2 from '../images/img2.png'
import img3 from '../images/img3.png'
import { Link } from 'react-router'


function Nav() {
  return (
    <div>
      <section class="nav">
     <div class="row">
      <div class="col1">
     <Link to ="/" class="b1"> <img src={img1} width={180}/></Link>
      </div>
       <div class="col2">
        <form class="d-flex" role="search">
        <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button class="btn btn-outline-success" type="submit">Search</button>
      </form>
      </div>
      <div class="col3">
        <img src={img2}/>
      </div>
       <div class="col4">
       <Link to="/cart"> <img src={img3}/></Link>
      </div>
       <div class="col5">
        <h2 class="h">SING IN </h2>
      </div>
       <div class="col6">
        <button>REGISTER</button>
      </div>
     </div>
    </section>
     <section class="nav2">
     <ul>
     <Link to ="/" class="b1"> <li>HOME</li> </Link>
       <Link to ="/nav" class="b1"><li>SHOP BY CATEOGRY</li></Link>
       <Link to ="/nav1" class="b1"><li>SHOP BY AGE</li></Link> 
         <li>STORE LOCATOR</li>
          <Link to ="/nav2" class="b1"><li>BLOGS</li></Link>
     </ul>

     </section>
    </div>
  )
}

export default Nav
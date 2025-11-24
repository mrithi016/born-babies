import logo from './logo.svg';
import './App.css';
import Nav from './components/Nav';
import Home from './pages/Home';
import Foot from './footer/Foot';
import Pro1 from './product/Pro1';
import Pro from './product/Pro';
import Pro2 from './product/Pro2';
import Cart from './redux/Cart';
import { BrowserRouter,Routes,Route } from 'react-router';



function App() {
  return (
    <div>
    
    <BrowserRouter>
    <Nav/>
  
    <Routes>
      <Route path="/" element={<Home/>}/>
       <Route path="/nav" element={<Pro/>}/>
       <Route path="/nav1" element={<Pro1/>}/>
          <Route path="/nav2" element={<Pro2/>}/>
          <Route path='/nav3' element={<Pro1/>}/>
          <Route path='/cart' element={<Cart/>}/>
    </Routes>
    <Foot/>
   
    </BrowserRouter>
    
    </div>
  );
}

export default App;

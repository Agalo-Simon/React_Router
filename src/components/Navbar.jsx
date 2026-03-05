import logo from '../assets/logo.png'
import { NavLink, useNavigate } from 'react-router-dom';


const Navbar=()=>{
  const navigate = useNavigate();

  return(
    <div className='navbar' >

      <NavLink to="/"><img className= "logo" src={logo} alt="logo"/></NavLink>
    <div className='container' >
      <ul>
        <NavLink to="/"><li>Home</li></NavLink>
        <NavLink to="/about"><li>About</li></NavLink>
        <NavLink to="/products"><li>Products</li></NavLink>
        <NavLink to="/contact"><li>Contact</li></NavLink>
      </ul>
    </div>
      <button onClick={()=> navigate("/contact",{replace:true})} className='get-started-btn'>Get started</button>
    </div>
  )
}
export default Navbar;
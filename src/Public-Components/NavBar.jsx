import React, { useEffect, useState } from 'react';
import { Container, Row , Col} from 'react-bootstrap'
import { NavLink, useNavigate } from 'react-router-dom'
import Example from './SideBar';
import AOS from "aos";
import "aos/dist/aos.css";
import { APIS } from '../services/Services';
import Form from 'react-bootstrap/Form';
import CartMenu from './CartMenu';
import { useApp } from '../context/Context';

const NavBar = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const token = localStorage.getItem("token")
  const [product , setProduct] = useState([])
  const { favourites  , fetchFavourites} = useApp();
  const[profile , setProfile] = useState({})
  const navigate = useNavigate()
  const {fetchProfile , formm , searchh ,setSearchh} = useApp()

  useEffect(() => {
  fetchFavourites();
  }, []);
  useEffect(()=>{
    fetchProfile()
  } , [])




  useEffect(() => {
    AOS.init({
      
      disable: "phone",
      duration: 700,
      easing: "ease-out-cubic",
      once: true
    });
  }, []);

  return (
    <div className='fixed bor ' data-aos="fade-down">
    <Container>
          <Row className=''>
            <Col lg={3} xs = {8} className='d-flex'>
            <div className='pt-2'>
              <Example/>
            </div>
            <div >
                <img src="/imgs/Logo.png" alt="" className='logo'/>
            </div>
            </Col>
            <Col xs = {6} className='pt-3 hide'>
              <div className='w-100 search'>
                  <div style={{width :"82%"}}>
                    <input
                    type="text"
                    className='form-control mainSearch'
                    value={searchh}
                    onInput={(e)=>{setSearchh(e.target.value)}}/>
                  </div>
                  
                  <div style={{width :"18%"}}>
                    <button className='btn11 w-100' onClick={()=>{navigate("/products")}}>Search</button>
                  </div>
              </div>
             
            </Col>
            <Col lg={3} xs = {4}>
              <div className='d-flex justify-content-evenly pa'>
                <div className='ic'>
                  <NavLink to="/favourite">
                    <div className='d-flex flex-column justify-content-center align-items-center'>
                      <div className='position-relative'>
                        <svg className='ssg' viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.3536 17.1307C10.5936 17.8207 9.42357 17.8207 8.66357 17.1207L8.55357 17.0207C3.30357 12.2707 -0.126429 9.16065 0.00357106 5.28065C0.0635711 3.58065 0.933571 1.95065 2.34357 0.990654C4.98357 -0.809346 8.24357 0.0306542 10.0036 2.09065C11.7636 0.0306542 15.0236 -0.819346 17.6636 0.990654C19.0736 1.95065 19.9436 3.58065 20.0036 5.28065C20.1436 9.16065 16.7036 12.2707 11.4536 17.0407L11.3536 17.1307Z" fill="#8B96A5"/></svg>
                        <div className='counter'>{favourites.length}</div>
                      </div>
                      <div>
                        wishlist 
                      </div>
                    </div>
                  </NavLink>
                 
                  
                </div>
                
                <div className='ic hide'>
                  <NavLink to="/contactUs">
                    
                  <div className='d-flex flex-column justify-content-center align-items-center'>
                    <div>
                      <svg className='ssg' viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M18 0H2C0.9 0 0.01 0.9 0.01 2L0 20L4 16H18C19.1 16 20 15.1 20 14V2C20 0.9 19.1 0 18 0ZM5 7H15C15.55 7 16 7.45 16 8C16 8.55 15.55 9 15 9H5C4.45 9 4 8.55 4 8C4 7.45 4.45 7 5 7ZM11 12H5C4.45 12 4 11.55 4 11C4 10.45 4.45 10 5 10H11C11.55 10 12 10.45 12 11C12 11.55 11.55 12 11 12ZM15 6H5C4.45 6 4 5.55 4 5C4 4.45 4.45 4 5 4H15C15.55 4 16 4.45 16 5C16 5.55 15.55 6 15 6Z" fill="#8B96A5"/>
                  </svg>

                  </div>
                  <div className='link'>
                    message
                  </div>
                 </div>
                      
                    
                  </NavLink>
                </div>
                
                <div className='ic'>
                <CartMenu/>
                    
                      
                      
                    
                  
                </div>
                <div className='ic hide'>
                  <NavLink to="/profile">
                    
                  <div className='d-flex flex-column justify-content-center align-items-center'>
                  <div className='nav-img'>
                    <svg className='ssg' viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M10 10C12.7625 10 15 7.7625 15 5C15 2.2375 12.7625 0 10 0C7.2375 0 5 2.2375 5 5C5 7.7625 7.2375 10 10 10ZM10 11.5C6.6625 11.5 0 13.175 0 16.5V17.75C0 18.4375 0.5625 19 1.25 19H18.75C19.4375 19 20 18.4375 20 17.75V16.5C20 13.175 13.3375 11.5 10 11.5Z" fill="#8B96A5"/></svg>

                  </div>
                  <div className='link'>
                    {token
                    ?
                      "profile"
                    :
                      "sign in"
                    }
                    
                  </div>
                 </div>
                    
                    
                  </NavLink>
                </div>
              </div>
            </Col>
          </Row>
          
          <Row>
            <Col xs={12} className='showw'>
              <div className='w-100 search'>
                    <div style={{width :"82%"}}>
                    <input
                    type="text"
                    className='form-control mainSearch fsearch'
                    value={searchh}
                    onInput={(e)=>{setSearchh(e.target.value)}}/>
                  </div>
                  
                  <div style={{width :"18%"}}>
                    <button className='btn11 w-100 ffd' onClick={()=>{navigate("/products")}}>Search</button>
                  </div>
                </div>
            </Col>
           <Col lg = {12} className='hide'>
            <div className='hide d-flex gap-3 '>
              <NavLink to="/" className='link'>
                <div >
                  Home
                </div>
              </NavLink>
              <NavLink to="/products" className='link'>
                <div >
                  products 
                </div>
              </NavLink>
              <NavLink to="/contactUs" className='link'>
                <div >
                  Contact Us 
                </div>
              </NavLink>
              <NavLink to="/FAQ" className='link'>
                <div >
                  FAQ
                </div>
              </NavLink>
              <NavLink to="/dash" className='link'>
                <div >
                  Dashboard
                </div>
              </NavLink>
              <NavLink to="/login" className='link'>
                <div >
                  login
                </div>
              </NavLink>
              
            </div>
           </Col>
          </Row>
          
          
        </Container>
    </div>
    
  )
}

export default NavBar
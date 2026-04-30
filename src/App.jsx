import { Route, Routes, useLocation } from 'react-router';
import './App.css'
import Home from './pages/Home'
import 'bootstrap/dist/css/bootstrap.min.css';
import FirstLayout from './Layouts/FirstLayout';
import ContactUs from './pages/ContactUs';
import Products from './pages/Products';
import Login from './Auth/Login';
import Otp from './Auth/Otp';
import FAQ from './pages/FAQ';
import Register from './Auth/Register';
import Profile from './pages/Profile';
import SecondLayout from './Layouts/SecondLayout';
import Details from './pages/Details';
import Favourite from './pages/Favourite';
import Loading from './Public-Components/Loading';
import Layout from './Layouts/Layout';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Cart from './pages/Cart';
import Dashboard from './pages/Dashboard';
import CheckOut from './pages/CheckOut';
import Not from './pages/Not';

function App() {
  const location = useLocation();

  return (
    <>
    <ToastContainer
    position="bottom-left"
    theme="light"
    toastStyle={{
      background: "#ffffff",
      color: "#000000",
      borderRadius: "12px",
      padding: "12px 16px",
    }}
    progressStyle={{
      background: "#4F46E5",
    }}
  />

    <Routes location={location} key={location.pathname}>
      <Route path='/' element = {<FirstLayout><Home/></FirstLayout>}/>
      <Route path='/contactUs' element = {<FirstLayout><ContactUs/></FirstLayout>}/>
      <Route path='/products' element = {<FirstLayout><Products/></FirstLayout>}/>
      <Route path='/FAQ' element = {<FirstLayout><FAQ/></FirstLayout>}/>
      <Route path='/profile' element = {<Profile/>}/>
      <Route path='/login' element = {<Login/>}/>
      <Route path='/otp' element = {<Otp/>}/>
      <Route path='/loading...' element = {<Loading/>}/>
      <Route path='/register' element = {<Register/>}/>
      <Route path='/product/:id' element = {<FirstLayout><Details/></FirstLayout>}/>
      <Route path='/favourite' element = {<FirstLayout><Favourite/></FirstLayout>}/>
      <Route path='/cart' element = {<FirstLayout><Cart/></FirstLayout>}/>
      <Route path='/dash' element = {<Dashboard/>}/>
      <Route path='/checkOut' element = {<CheckOut/>}/>
      <Route path='/*' element = {<Not/>}/>
    </Routes>
    
    
    </>
  )
}

export default App

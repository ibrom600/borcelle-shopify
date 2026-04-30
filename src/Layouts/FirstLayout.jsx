import React, { children } from 'react'
import NavBar from '../Public-Components/NavBar'
import Footer from '../Public-Components/Footer'

const FirstLayout = ({children}) => {
  return (
    <>
   <header>
        <NavBar/>
   </header>
        <main>
            {children}
        </main>
   <footer>
        <Footer/>
   </footer>
    </>
  )
}

export default FirstLayout
import React, { children } from 'react'
import NavBar from '../Public-Components/NavBar'


const SecondLayout = ({children}) => {
  return (
    <>
   <header>
        <NavBar/>
   </header>
        <main>
            {children}
        </main>
   <footer>
       
   </footer>
    </>
  )
}

export default SecondLayout
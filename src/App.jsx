import { useState } from 'react'

import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import './App.css'
import Strip from './components/Strip'
import Services from './sections/Services'


function App() {
  const [count, setCount] = useState(0)

  return (
  
    <div 
      className="max-w-[1440px] mx-auto relative overflow-hidden"
    >
     
      <Navbar/>
      <Hero />
      <Strip />
      <Services/>
      </div>
   
  )
}

export default App

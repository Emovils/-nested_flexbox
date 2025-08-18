import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex flex-col items-center justify-center bg-black border-b w-screen h-screen ">
    
      <div className="flex flex-col justify-center items-center bg-black p-4 mb-2">
        <h1 className="text-orange-700 font-bold text-3xl capitalize text-center">
          Product
        </h1>
        <p className="text-sm text-center text-white mt-2">
          Affordable quality, everytime.
        </p>
      </div>

      <div className="flex flex-row items-center justify-center w-[60rem] gap-6">

        <div className="flex flex-col items-center justify-center gap-2 w-[15rem] h-[12rem] border border-solid border-white p-4 rounded">
          
          <div className="w-10 h-10 bg-orange-700 rounded-full"></div>
          <h2 className="text-white text-sm font-medium">MATTE</h2>
          <p className="text-white text-sm">
            A subtle but elegant finish for low touch and delicate surfaces.
          </p>
          <a href="#" className="font-bold uppercase tracking-wide transition duration-300 hover:text-sky-200"
             style={{ color:'blue' }}> Explore</a>
        
        </div>

      
        <div className="flex flex-col items-center justify-center gap-2 w-[15rem] h-[12rem] border border-solid border-white p-4 rounded">
          <div className="w-10 h-10 bg-orange-700 rounded-full"></div>
          <h2 className="text-white text-sm font-medium">SEMI-GLOSS</h2>
          <p className="text-white text-sm">
            Our signature finish for high wear parts, details and surfaces.
          </p>
          <a href="#" className="font-bold uppercase tracking-wide transition duration-300 hover:text-sky-200"
             style={{ color:'blue' }}> Explore</a>
        </div>

        <div className="flex flex-col items-center justify-center gap-2 w-[15rem] h-[13rem] border border-solid border-white p-4 rounded">
          <div className="w-10 h-10 bg-orange-700 rounded-full"></div>
          <h2 className="text-white text-sm font-medium">HIGH-GLOSS</h2>
          <p className="text-white text-sm text-center">
            An eye-stopping shine best for metals and other smooth surfaces.</p>
            <a href="#"className="text-blue-500 font-bold uppercase tracking-wide transition duration-300 hover:text-sky-200 mt-2">
              Explore </a>
              </div>
      </div>
    </div>
  )
}

export default App

import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen flex flex-col">
      
      
      <div className="bg-blue-300 p-4 text-center font-extrabold">
        Header
      </div>

      
      <div className="flex flex-1">
        
        <div className="bg-pink-300 w-1/4 flex items-center justify-center font-bold">
          Aside
        </div>

        
        <div className="flex flex-col flex-1">
          
          
          <div className="bg-violet-300 h-[8rem] flex items-center justify-center font-bold">
            Nav
          </div>
          
          
          <div  className="bg-red-300 flex-1 flex items-center justify-center font-bold">
            Article
          </div>
        
        </div>
      </div>

      
      <footer className="bg-purple-300 p-4 text-center font-bold">
        Footer
      </footer>
    </div>
  )
}

export default App

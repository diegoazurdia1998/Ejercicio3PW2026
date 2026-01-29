import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Saludo from "./assets/Saludo.jsx";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <div>
            <Saludo />
        </div>
    </>
  )
}

export default App

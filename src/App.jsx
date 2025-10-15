import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import DetailsProp from "./Props/props.jsx";
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <DetailsProp/>
    </>
  )
}

export default App

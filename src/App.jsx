import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  const [counter, setCounter] = useState(0)


  // let counter=5
  const addValue=()=>{
    // counter++
    setCounter(counter + 1)
  }
  const substractValue=()=>{
    // counter--
    setCounter(counter - 1)
  }


  return (
    <>
    <h1>Counter app</h1>
  <h2>counter value : {counter}</h2>
  <button
  onClick={addValue}
    >add value {counter} </button>
  <br/>
  <button
  onClick={substractValue}
  >substract value {counter}</button>


    </>
  )
}

export default App

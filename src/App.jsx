import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(10)

  const addValue = () => {
    setCounter(prevCount => (prevCount < 20) ? counter + 1 : prevCount)
  }

  const removeValue = () => {
    setCounter(prevCount => (prevCount > 0) ? counter - 1 : prevCount)
  }

  return (
    <>
      <div className='flex space-x-4'>
        <button className='!bg-blue-500 !text-white !px-4 !py-2 !rounded' onClick={addValue}>Add Value</button>

        <button className='!bg-red-500 !text-white !px-4 !py-2 !rounded' onClick={removeValue}>Remove Value</button>

        <h2 className='text-2xl'>Counter: {counter}</h2>
      </div>
    </>
  )
}

export default App

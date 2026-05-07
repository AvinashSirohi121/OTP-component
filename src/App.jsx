import { useState } from 'react'
import OtpComponent from './component/OtpComponent'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <OtpComponent/>
   </div>
  )
}

export default App

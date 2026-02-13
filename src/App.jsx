import { useState } from 'react'
import Landing from './components/landing'
function App() {
const [pressCount, setPressCount] = useState(0);

  return (
    <>
    <Landing />
    </>
  )
}

export default App

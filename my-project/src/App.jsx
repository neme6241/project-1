import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './compnnt/Navbar'
import Home from './compnnt/home'
import List from './compnnt/List'
import Text from './compnnt/Text'
import Form from './compnnt/Form'
import Footer from './compnnt/Footer'
function App() {
  const [count, setCount] = useState(0)


  return (
    <>
      <div className=' w-full overflow-hidden'>
        <Navbar />
        <Home />
        <List />
        <Text />
        <Form />
        <Footer />
      </div>
    </>
  )
}

export default App

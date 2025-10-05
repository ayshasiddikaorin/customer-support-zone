
import './App.css'
import { Navbar  } from './component/navbar'
import { Footer } from './component/Footer'
import { MainSection } from './component/MainSection'

function App() {
  return (
    <div className='h-screen '>
      <Navbar />  
      <MainSection/>
      <Footer/>
    </div>
  )
}

export default App

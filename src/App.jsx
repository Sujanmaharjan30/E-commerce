import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';


import { Outlet } from 'react-router-dom'

function App() {
  

  return (
    <div className='min-h-screen flex flex-col gap-[20px]'>
      <Header/>
        <main className='flex-1 pb-12' >
          <Outlet/>
        </main>
        <Footer/>
    </div>
  )
}

export default App

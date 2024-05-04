import React from 'react'
import {BrowserRouter,Route,Routes} from 'react-router-dom'

// importing components
import Header from './components/Header'
import Footer from './components/Footer'

// importing pages
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Project from './pages/Project'


const App = () => {
  return (
    <BrowserRouter>
    <Header/>
    <Routes>
       < Route path='/' element={<Home/>}/>
       < Route path='/about' element={<About/>}/>
       < Route path='/contact' element={<Contact/>}/>
       < Route path='/project' element={<Project/>}/>
       < Route path='/login' element={<Login/>}/>
       < Route path='/signup' element={<SignUp/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
  )
}

export default App

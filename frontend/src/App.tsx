import {Route, BrowserRouter, Routes} from 'react-router-dom';
import Login from './pages/login.tsx';
import {Register} from './pages/register.tsx';
import {Header} from './components/header.tsx';
import {Nav} from './components/nav.tsx'; 
import {Footer} from './components/footer.tsx';
import './App.css'

function App() {
  return (
    <BrowserRouter>
    <Header/>
    <Nav/>
    <Routes> 
      <Route path="/" element={<Login/>} />
      <Route path ="/register" element={<Register/>} />
    </Routes>
    <Footer/>
    </BrowserRouter>
  )
}

export default App
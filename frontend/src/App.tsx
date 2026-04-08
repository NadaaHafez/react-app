import {Route, BrowserRouter, Routes} from 'react-router-dom';
import Login from './pages/login.tsx';
import {Register} from './pages/register.tsx';
import {Home} from './pages/home.tsx';
import {Audit} from './pages/audit.tsx';
import {Header} from './components/header.tsx';
import {Nav} from './components/nav.tsx';
import {Footer} from './components/footer.tsx';
import {AuthGuard} from './components/AuthGuard.tsx';
import './App.css'

function App() {
  return (
    <BrowserRouter>
    <Header/>
    <Nav/>
    <Routes>
      <Route path="/" element={<Login/>} />
      <Route path="/register" element={<Register/>} />
      <Route path="/home" element={<AuthGuard><Home/></AuthGuard>} />
      <Route path="/audit" element={<AuthGuard><Audit/></AuthGuard>} />
    </Routes>
    <Footer/>
    </BrowserRouter>
  )
}

export default App
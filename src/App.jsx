import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './pages/Home'
import Ex1Soma from './pages/Ex1Soma'
import Ex2Media from './pages/Ex2Media'
import Ex3Minutos from './pages/Ex3Minutos'
import Ex4Velocidade from './pages/Ex4Velocidade'
import Ex5Desconto from './pages/Ex5Desconto'
import Ex6JurosSimples from './pages/Ex6JurosSimples'
import './App.css' 

function App() {
  return (
    <>
      <div>
        <Nav/>
        <div className='container'>
          <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/ex1' element={<Ex1Soma/>} />
            <Route path='/ex2' element={<Ex2Media/>} />
            <Route path='/ex3' element={<Ex3Minutos/>} />
            <Route path='/ex4' element={<Ex4Velocidade/>} />
            <Route path='/ex5' element={<Ex5Desconto/>} />
            <Route path='/ex6' element={<Ex6JurosSimples/>} />
          </Routes>
          <div className='footer'>React + Vite * Exercicioos basiccos de calculo</div>
        </div>
      </div>
    </>
  )
}

export default App

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ListEmpComponent from './components/ListEmpComponent'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import EmpComponent from './components/EmpComponent'

function App() {


  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>
          {/* /* //localhost:3000 */}
          <Route path='' element={<ListEmpComponent />}></Route>
          {/* /* //localhost:3000/employees */}
          <Route path='/employees' element={<ListEmpComponent />}></Route>
          {/* localhost:3000/add-emp */}
          <Route path='/add-emp' element={<EmpComponent />}></Route>
          {/* http://localhost:3000/edit-emp */}
          <Route path='/edit-emp/:id' element={<EmpComponent />}></Route>
        </Routes>
        {/* <ListEmpComponent /> */}
        <FooterComponent />
      </BrowserRouter>
    </>
  )
}

export default App

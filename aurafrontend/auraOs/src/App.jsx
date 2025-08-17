import React from 'react'
import Windowhome from './components/windowhomepage/Windowhome'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Windowlockscreen from './components/windowstart/Windowlockscreen';
import WindowStart from './components/windowstart/WindowStart';
import Loginscreen from './components/windowstart/loginscreen';
const App = () => {
  return (
    <div className='h-screen w-full bg-black '>
<BrowserRouter>

<Routes>
  
  <Route path="/loading" element={<WindowStart/>}/>
  <Route path="/login" element={<Windowlockscreen/>}/>
  <Route path="/home" element={<Windowhome/>}/>
  <Route path="/" element={<Loginscreen/>}/>
</Routes>

</BrowserRouter>
    </div>
  )
}

export default App





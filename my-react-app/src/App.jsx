import {BrowserRouter, Routes, Route} from "react-router-dom"; 
// import Navbar from "./Navbar.jsx";
import Home from './Home.jsx'

import Character from './components/Character.jsx'

function App() {

  return (
    <>
    {/* <BrowserRouter>
    <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Home/>} />
      </Routes>
    </BrowserRouter>
    <Character/> */}

      <BrowserRouter>
      {/* <Navbar></Navbar> */}
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/homer" element={<Character/>} />
        </Routes>
      </BrowserRouter>
    
    </>
  )
}

export default App;

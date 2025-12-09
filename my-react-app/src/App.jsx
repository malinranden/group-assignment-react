import {BrowserRouter, Routes, Route} from "react-router-dom"; 
// import Navbar from "./Navbar.jsx";
import Home from './Home.jsx'
import Character from './components/Character.jsx'
import Card from "./components/Card.jsx";

function App() {

  return (
    <>

      <BrowserRouter>
      {/* <Navbar></Navbar> */}
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/homer" element={<Character/>} />
          <Route path="/card" element={<Card/>} />
        </Routes>
      </BrowserRouter>
    
    </>
  )
}

export default App;

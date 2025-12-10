import {BrowserRouter, Routes, Route} from "react-router-dom"; 
// import Navbar from "./Navbar.jsx";
import Home from './Home.jsx'
import Character from './components/Character.jsx'
// import Card from "./components/Card.jsx";
import Game from "./pages/Game/GameUI.jsx";

function App() {

  return (
    <>

      <BrowserRouter>
      {/* <Navbar></Navbar> */}
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/character" element={<Character/>} />
          <Route path="/game" element={<Game/>} />
        </Routes>
      </BrowserRouter>
    
    </>
  )
}

export default App;

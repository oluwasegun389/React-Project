import {BrowserRouter as Router, Routes, Route, Link} from "react-router-dom"
import Home from "./Pages/Homepage/Home";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";


function App() {
  return (
   <Router>
    <Routes>
      <Route path="/" element={<Home/>}/>
    </Routes>
   </Router>
  );
}

export default App;

import './App.css'

import Header from './MyComponents/Header'
import Footer from './MyComponents/Footer'
import About from './MyComponents/About'
import Projects from './MyComponents/Projects'
import Contacts from './MyComponents/Contacts'

import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";


function App() {


  return (
    <div className='bg-black text-white'>
      <div>
        <Router>
          <Header Logo="AS" />

          <Routes>
            <Route
              path="/"
              element={<About />}
            />
            <Route
              path="/projects"
              element={<Projects />}
            />
            <Route
              path="/contact"
              element={<Contacts />}
            />
          </Routes>
          <Footer />
        </Router>
      </div>
    </div>
  )
}

export default App

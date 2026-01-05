
import './App.css'
import Banner from './Banner'
import Nav from './Nav'
import Card from './Card'
import Footer from './Footer'
import { useState } from 'react'
function App() {
let [a] = useState(20);
  return (
    <>
    {/* <h1>Hell we are here - {a}</h1> */}
     {/* <h1>React Shopify Development </h1> */}
     <Nav />
     <Banner />
     <div className="main-card-container">
     <Card />
     <Card />
     <Card />
     <Card />
     </div>
     
     <Footer />
    </>
  )
}

export default App

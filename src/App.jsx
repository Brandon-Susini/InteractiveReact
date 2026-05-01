import { useState } from 'react'
import Header from "./comp/Header.jsx"
import AddIng from './comp/AddIngredient.jsx'
import Forms from "./comp/Forms.jsx"

import "./App.css"

function App() {
  const [compToShow,setCompToShow] = useState(0)
  const components = [<AddIng />, <Forms />]
  function switchComp(){
    setCompToShow(c => (c + 1)%2)
  }
  
  return (
    <>
      <button onClick={switchComp}>Switch Component</button>
      <Header />
      {components[compToShow]}
      {/* <AddIng /> */}
      {/* <Forms /> */}
    </>
  )
}

export default App

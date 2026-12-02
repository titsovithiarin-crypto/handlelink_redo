import { useState } from 'react'
import './App.css'
// import OnClick from './components/OnClick'
import OnClickk from './components/OnClickk'
import OnChange from './components/OnChange'
import products from './data/products'
import OnSubmit from './components/OnSubmit'
import OnKeyDown from './components/OnKeyDown'

function App() {
  return(
    <>
      <OnKeyDown/>
      <OnSubmit/>
      <OnChange products={products}/>
      <OnClickk/>
    </>
  )
}

export default App



import { Suspense } from 'react'
import './App.css'
import Countrs from './Components/countres/Countrs'

const countrisPromis = fetch('https://openapi.programming-hero.com/api/all')
.then(res => res.json())

function App() {
  

  return (
    <>
     
     <Suspense fallback = {<p>nadir on the lodinf.....</p>}>
      <Countrs countrisPromis = {countrisPromis}></Countrs>
     </Suspense>
      
    </>
  )
}

export default App

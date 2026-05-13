import React, { useState } from 'react'
import StudentCard from './component/StudentCard'
import Counter from './component/Counter'

const App = () => {
 

  
  return (
    <div>
     < StudentCard 
     StudentName="Tanu Thakur" 
     Course="BCA" 
     RollNumber={47}/>

     < StudentCard 
     StudentName="Parul Thakur" 
     Course="Btech" 
     RollNumber={12}/>

     < StudentCard 
     StudentName="Samantha Thakur" 
     Course="Zollogy" 
     RollNumber={7}/>

    <Counter/>
    </div>
  )
}

export default App

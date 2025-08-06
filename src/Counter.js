import React from 'react'
import { useState } from 'react'

export default function Counter() {
    let [value,setValue]=useState(0);
  return (
    <div>
<button onClick={(()=>(setValue(value=>value-1)))}> - </button>
<p>{value}</p>
<button onClick={(()=>(setValue(value=>value+1)))}>+</button>
    </div>
  )
}

import React from 'react'
import { useState,useEffect } from 'react'

function ScreenWidth() {
const [width,setWidth]=useState(window.innerWidth);
useEffect(()=>{
    window.addEventListener("resize",handle);

    return()=>{
        window.removeEventListener("resize",handle);
    }
},[width]
)
function handle(){
    setWidth(window.innerWidth);
}


  return (
    <div>
      <h1>{width}px</h1>
    </div>
  )
}
export default ScreenWidth;
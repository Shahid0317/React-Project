import React from 'react'
import {useState,useEffect } from 'react'

export default function Message() {
    let [Message,setMessage]=useState(0);

     useEffect(()=>{
            alert("page loaded");
            
        },[Message])

  
    function dis(){
        setMessage("login Successfully")
        setTimeout(()=>{
            setMessage("")
        },2000)
    }

  return (
    <div>
      <button onClick={dis}>login</button>
      <p>{Message}</p>
       {/* <input type="text" placeholder='enter the text' onChange={(event)=>setMessage(event.target.value)}/>
      <p>The Total Length{Message.length}</p> */}
    </div>
  )
}

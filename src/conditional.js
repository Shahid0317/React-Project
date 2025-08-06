
import React from "react"

export default function conditional(props) {
    if(props.value){
        return<h1>Ligin Sucessfull</h1>
    }
    else{
        return<h1>please login</h1>
    }
}



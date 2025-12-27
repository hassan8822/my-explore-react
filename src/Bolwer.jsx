import { useState } from "react"

export default function Bolwer(){
    const[over,setOver] =useState(0)

    const handleOver =()=>{
        const updatedOver =over+1;
        setOver(updatedOver)
    }
    



    return(
        <div>
            <h2>Over: {over}</h2>
            <button onClick={handleOver}>TotalOver</button>
            <button>Noball</button>
        </div>

    )
}
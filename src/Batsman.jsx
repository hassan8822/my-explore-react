import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns] = useState(0)
    const [sixes,setSixes] =useState(0);
    const[four,setFour] = useState(0);

    const handleSingle =()=>{
        const updatedRuns =runs + 1;
        setRuns(updatedRuns)
    }

    const handleFour = ()=>{
        const updatedRuns =runs + 4;
        const updatedFour =four + 1;
        setFour(updatedFour)
        setRuns(updatedRuns)
    }
    const handleSix = ()=>{
        const updatedRuns =runs + 6;
        const updatedSixes = sixes + 1;
        setSixes(updatedSixes)
        setRuns(updatedRuns)
    }

    const batsmanStyle ={
        border:'2px solid green'
    }
    return(
        <div style={batsmanStyle}>
            {
                runs > 50 && <p>Congratulations</p>
            }
            <h2>Player : Batsman</h2>
            <h1>Score :{runs} </h1>
            <p><small>Six :{sixes}</small></p>
            <p><small>Four : {four}</small></p>
            <button onClick={handleSingle}>singles</button>
            <button onClick={handleFour}>four</button>
            <button onClick={handleSix}>six</button>
        </div>
    )

}
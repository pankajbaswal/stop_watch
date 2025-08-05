import { useRef, useState } from "react";
import "./StopWatchCompo.jsx";

function StopWatchCompo(){
    const [time , setTime] = useState(0);
    const stopWatchRef =useRef(0);
    const intervalRef =useRef(null);

    function handleStart(){
       stopWatchRef.current = new Date().getTime()
       intervalRef.current = setInterval(() =>{
        setTime(new Date().getTime()-stopWatchRef.current);
       },10)
    }

    function handlePause(){
        clearInterval(intervalRef.current);
    }

    function handleReset(){
        clearInterval(intervalRef.current);
        setTime(0);  
    }

    function FormatTime(){
        const ms = Math.floor((time %1000)/10).toString().padStart(2 ,"0");
        const min = Math.floor((time /1000)%60).toString().padStart(2 ,"0");
        const sec = Math.floor(((time /1000)%60)%60).toString().padStart(2 ,"0");
        const H = Math.floor((time/(1000*60*60))).toString().padStart(2 ,"0");

        return `${H}:${min}:${sec}:${ms}`;
    }

 
    return(

    <div className="stopWatch">
       <span className="timer">{FormatTime()}</span> 
       <div>
      <button onClick={handleStart}>Start</button>
      <button onClick={handlePause}>Pause</button>
      <button onClick={handleReset}>Reset</button> 
      </div>
    </div>      
    )
}

export default StopWatchCompo;
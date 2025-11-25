import React, {useState, useEffect, useRef} from "react"

function Watch() {
    
const [IsRunning, setIsRunning] = useState(false)
const [elapsedTime, setElapsedTime] = useState(0)
const intervalIdRef = useRef(null)
 const startTimeRef = useRef(0)
 
 useEffect(()=>{
 if(IsRunning){
  intervalIdRef.current = setInterval(() =>{
 setElapsedTime(Date.now() - startTimeRef.current)
    }, 10)
 }

 return () =>{
    clearInterval(intervalIdRef.current)
 }
 }, [IsRunning])

function start(){
    setIsRunning(true)
    startTimeRef.current = Date.now() - elapsedTime
}
function stop(){
setIsRunning(false)
}
function reset(){
setElapsedTime(0)
IsRunning(false)
}
function formatTime(){
    let hours = Math.floor(elapsedTime / (1000 * 60 *60))
    let minutes = Math.floor(elapsedTime / (1000 * 60) %60)
    let second = Math.floor(elapsedTime / (1000)%60)
    let miliSecond = Math.floor(elapsedTime % 1000 / 10)

    hours = String(hours).padStart(2,"0")
    minutes = String(minutes).padStart(2,"0")
    second = String(second).padStart(2,"0")
    miliSecond = String(miliSecond).padStart(2,"0")

return `${hours}:${minutes}:${second}:${miliSecond}`;
}



return(
    <div className="stopwatch">
        <div className="display">
            {formatTime()}
        </div><div className="controls">
            <button onClick={start} className="start">Start</button>
            <button onClick={stop} className="stop">Stop</button>
            <button onClick={reset} className="reset">Reset</button>
        </div>
    </div>
)
}
export default Watch

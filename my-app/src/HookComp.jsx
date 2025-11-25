import React, { useState, useEffect} from "react" 
function HookComp(){
const [count,setCount] = useState(0)
const [color, setColor] = useState("green")

// useEffect(function,[dependencied])  //dependencies are what i wan the useEffect function to apply on
//useEffect keeps code organize, to affect it running wen u dont want it  
useEffect(() =>{
    document.title = `Counting: ${count} ${color}`,
     [count, color]})
function addCount (){
    setCount(c => c + 1)
}
function removeCount(){
    setCount(c => c>0 ? c -1 : c = 0)

}
function changeColor(){
setColor(c => c === "green" ? "red" : "green")
}
const [width, setWidth] = useState(window.innerWidth)
const [height, setHeight] = useState(window.innerHeight)

useEffect(()=>{           // arrow function style
window.addEventListener("resize", handleResize);
console.log("event added");

return () =>{
    window.removeEventListener("resize",handleResize)
    console.log("event removed");
}
},[])

useEffect(() =>{
    document.title = `size: ${width} x ${height}`;
}, [width,height]);


// window.addEventListener("resize", handleResize);    // this alone re-run too many times, move it to useEffect  //resize is another event like click
function handleResize(){
    setWidth(window.innerWidth)
    setHeight(window.innerHeight)
 }
 
    return(<>
        <div>
  <p style={{color: color}}> Count:{count} </p>
  <button onClick={addCount}>Add</button>
  <button onClick={removeCount}>Delete</button><br />
  <button onClick={changeColor}>Change Color</button>
        </div>
 
 <div>
                  <p>width:{width}px</p>
            <p>Height:{height}px</p>

 </div>
    </>)
}
export default HookComp
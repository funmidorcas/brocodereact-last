import React, { useState, useEffect, useRef} from "react" 
function Component(){
// useRef doesnt cause a component to render when its value changes
// let [number, setNumber] = useState(0)  // we are goin to useRef not useState now

const inputRef1 = useRef(null)
const inputRef2 = useRef(null)
const inputRef3 = useRef(null)
useEffect(() =>{
  console.log("render")
})
function handleClick1(){
  // setNumber(n =>n +1)  // useState method
//  inputRef.current++     //useRef have a single property called current
inputRef1.current.focus()
inputRef1.current.style.backgroundColor ="yellow"     //wen i click it focus on inputRef
inputRef2.current.style.backgroundColor =""     
inputRef3.current.style.backgroundColor =""     
}
function handleClick2(){
inputRef2.current.focus()
inputRef1.current.style.backgroundColor =""     
inputRef2.current.style.backgroundColor ="yellow"     
inputRef3.current.style.backgroundColor =""     
}
function handleClick3(){
inputRef3.current.focus()
inputRef1.current.style.backgroundColor =""     
inputRef2.current.style.backgroundColor =""     
inputRef3.current.style.backgroundColor ="yellow"     
}

    return(
        <> 
      <div>
        <button onClick={handleClick1}>
          clicke me here1
        </button> 
        <input ref={inputRef1} />
        <button onClick={handleClick2}>
          clicke me here2
        </button> 
        <input ref={inputRef2} />
        <button onClick={handleClick3}>
          clicke me here3
        </button> 
        <input ref={inputRef3} />
      </div>
        </>
    )
}
export default  Component
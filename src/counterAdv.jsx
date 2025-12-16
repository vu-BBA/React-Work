import React, {useState} from "react"

function AdvCouneter(){
  const [count , setCount]= useState(0);
  const [value, setValue] = useState(1);
  
 const increment=()=>{
    setCount(count+value)
  }
 const decrement=()=>{
  setCount(count-value)
 }
 const restart=()=>{
  setCount(0)
 }
  return(
    <>
    <div className= "count">
    <p style={{color:"white" , textAlign:"center", fontSize:"30px"}}>Count: {count}</p>
    <div >
    <span>Step:</span>
    <input 
    type="Number" 
    value={value}
    onChange= {(e)=>setValue(Number(e.target.value))}/>
     </div>
    <button onClick={increment} >count++</button>
    <button onClick= {decrement} 
    disabled= {count<=0}>count--</button>
    <button onClick={restart}>Restart</button>
    </div> 
    </>
  )
}
export default AdvCouneter
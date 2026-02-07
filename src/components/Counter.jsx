import React, { useReducer } from 'react'

const initialvalue = 5; 
const countReducer = (state, action)=>{
    if(action.type === "INC") return state+1
     if(action.type === "DEC") return state-1
      if(action.type === "RES") return initialvalue
      return state
}

const Counter = () => {
    const [count, stateDispatch] = useReducer(countReducer, initialvalue)
  return (
    <>
    <div className='bg-green-100 p-10 '>
        <h1 className='text-center bg-green-950 text-white p-4 rounded w-10'>{count}</h1>
        <button className='bg-blue-700 text-white p-2 m-10 rounded' onClick={() => stateDispatch({ type: "INC" })}>Increment</button>
        <button className='bg-blue-700 text-white p-2 m-10 rounded' onClick={() => stateDispatch({ type: "DEC" })}>Decrement</button>
        <button className='bg-blue-700 text-white p-2 m-10 rounded' onClick={() => stateDispatch({ type: "RES" })}>Reset</button>
    </div>

    </>
  )
}

export default Counter
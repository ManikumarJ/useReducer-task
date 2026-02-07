import React, { useReducer } from 'react'

const initialvalues = {
  name : "",
  email : "",
  password : ""
}
const formReducer = (state, action) =>{
  if(action.type === "SET_NAME"){
    return{...state, name:action.data}
  }
  if(action.type === "SET_EMAIL"){
    return{...state, email:action.data}
  }
  if(action.type === "SET_PASSWORD"){
    return{...state, password:action.data}
  }
  return state;
}
const InputField = () => {
  const [state, stateDispatch] = useReducer(formReducer, initialvalues)
  return (
    <>
        <label className=''>Name:</label>
        <input className='bg-blue-100 m-4 p-2 rounded-ml' type="text" placeholder='Enter Your Name' value={state.name} onChange={(e)=> stateDispatch({type:"SET_NAME", data:e.target.value})}/>
        <label>Email:</label>
        <input className='bg-blue-100 m-4 p-2 rounded-ml' type="email" placeholder='Enter Your email id' value={state.email} onChange={(e)=> stateDispatch({type:"SET_EMAIL", data:e.target.value})}/>
        <label>Password</label>
        <input className='bg-blue-100 m-4 p-2 rounded-ml' type="password" placeholder='Enter Your Password' value={state.password} onChange={(e)=> stateDispatch({type:"SET_PASSWORD", data:e.target.value})}/>

        <p>Name: {state.name}</p>
        <p>Email: {state.email}</p>
        <p>Password: {state.password}</p>         

    </>
)
}

export default InputField
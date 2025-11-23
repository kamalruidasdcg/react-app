import React from "react";
import { useState } from "react";
import { useDispatch } from "react-redux";

function Common() {
  const [data,setData]=useState()
   const [text,setText]=useState('')
   const dispatch = useDispatch()
   const increment = () =>{}
   const decrement = () =>{}
  return (
    <div >
 <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
}

export default Common;

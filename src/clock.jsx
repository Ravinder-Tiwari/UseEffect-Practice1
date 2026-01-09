import React from 'react';
import {useState,useEffect} from "react"
const Clock = () => {
    const [timer, setTimer] = useState(new Date().toLocaleTimeString());
    const [show, setShow] = useState(true);
   useEffect(()=>{

    if(!show) return;
  const interval =  setInterval(function(){
    console.log("useEffect")
        setTimer(new Date().toLocaleTimeString())
    },1000)
    return (()=>{
        clearInterval(interval)
    })
   },[show])
  return (
    <div className='h-screen bg-black text-white p-10'>
        <button className='bg-emerald-500 px-3 py-1 rounded' onClick={()=>{
            setShow(!show)
        }}>Click</button>
        {
            show&&<h1>Current Time = {timer}</h1>
        }
    </div>
  );
};

export default Clock;
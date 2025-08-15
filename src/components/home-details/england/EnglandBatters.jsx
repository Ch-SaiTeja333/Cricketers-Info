import React from 'react'
import { useState ,useEffect } from 'react';
import DisplayBattersDetails from '../../display-data/DisplayBattersDetails'
function EnglandBatters() {
   let [battersList,setBattersList]=useState([]);
   async function getbatters() {
     let res=await fetch('http://localhost:3000/england?name=englandbatterslist');
     let data=await res.json();
     setBattersList(data.englandBattersList);
     console.log(data);
   }
   useEffect(()=>{
     getbatters();
   },[]);
  return (
    <div>
      <DisplayBattersDetails array={battersList} ></DisplayBattersDetails>
    </div>
  )
}

export default EnglandBatters

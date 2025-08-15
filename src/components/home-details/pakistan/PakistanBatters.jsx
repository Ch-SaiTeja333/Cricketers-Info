import React from 'react'
import { useState ,useEffect } from 'react';
import DisplayBattersDetails from '../../display-data/DisplayBattersDetails';
function PakistanBatters() {
  let [battersList,setBattersList]=useState([]);
       async function getbatters() {
         let res=await fetch('http://localhost:3000/pakistan?name=pakistanBattersList');
         let data=await res.json();
         setBattersList(data.pakistanBattersList);
         // console.log();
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

export default PakistanBatters

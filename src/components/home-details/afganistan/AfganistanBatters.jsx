import React from 'react'
import { useState ,useEffect } from "react";
import DisplayBattersDetails from '../../display-data/DisplayBattersDetails';
function AfganistanBatters() {
  let [battersList,setBattersList]=useState([]);
     async function getbatters() {
       let res=await fetch('http://localhost:3000/afganistan?name=afganistanbatterslist');
       let data=await res.json();
       setBattersList(data.afganistanBattersList);
       // console.log();
     }
     useEffect(()=>{
       getbatters();
     },[]);
  return (
    <div>
      <DisplayBattersDetails array={battersList}></DisplayBattersDetails>
    </div>
  )
}

export default AfganistanBatters
// 
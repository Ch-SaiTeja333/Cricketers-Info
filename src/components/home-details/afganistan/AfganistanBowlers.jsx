import React from 'react'
import { useState ,useEffect } from "react";
import DisplayBowlersDetails from "../../display-data/DisplayBowlersDetails";
function AfganistanBowlers() {
  let [bowlersList,setBattersList]=useState([]);
     async function getbatters() {
       let res=await fetch('http://localhost:3000/afganistan?name=afganistanbatterslist');
       let data=await res.json();
       setBattersList(data.afganistanBowlersList);
       // console.log();
     }
     useEffect(()=>{
       getbatters();
     },[]);
  return (
    <div>
      <DisplayBowlersDetails array={bowlersList}></DisplayBowlersDetails>
    </div>
  )
}

export default AfganistanBowlers

import React from 'react'
import DisplayBowlersDetails from "../../display-data/DisplayBowlersDetails";
import { useState ,useEffect } from 'react';
function PakistanBowlers() {
  let [bowlersList,setBattersList]=useState([]);
       async function getbatters() {
         let res=await fetch('http://localhost:3000/pakistan?name=pakistanBattersList');
         let data=await res.json();
         setBattersList(data.pakistanBowlersList);
         // console.log();
       }
       useEffect(()=>{
         getbatters();
       },[]);
  return (
    <div>
      <DisplayBowlersDetails
        array={bowlersList}
      ></DisplayBowlersDetails>
    </div>
  );
}

export default PakistanBowlers

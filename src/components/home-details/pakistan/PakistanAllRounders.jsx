import React from 'react'
import DisplayAllRoundersDetails from "../../display-data/DisplayAllRoundersDetails";
import { useState ,useEffect } from 'react';
function PakistanAllRounders() {
 let [allRoundersList,setBattersList]=useState([]);
      async function getbatters() {
        let res=await fetch('http://localhost:3000/pakistan?name=pakistanBattersList');
        let data=await res.json();
        setBattersList(data.pakistanAllRoundersList);
        // console.log();
      }
      useEffect(()=>{
        getbatters();
      },[]);
  return (
    <div>
      <DisplayAllRoundersDetails
        array={allRoundersList}
      ></DisplayAllRoundersDetails>
    </div>
  );
}

export default PakistanAllRounders

import React from 'react'
import { useState ,useEffect } from 'react';
import DisplayAllRoundersDetails from '../../display-data/DisplayAllRoundersDetails';
function EnglandAllRounders() {
  let [allRoundersList,setBattersList]=useState([]);
      async function getbatters() {
        let res=await fetch('http://localhost:3000/england?name=englandbatterslist');
        let data=await res.json();
        setBattersList(data.engladAllRoundersList);
        // console.log(data);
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

export default EnglandAllRounders

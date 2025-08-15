import React from 'react'
import { useState ,useEffect } from 'react';
import DisplayAllRoundersDetails from '../../display-data/DisplayAllRoundersDetails';
function BangladeshAllRounders() {
  let [allRoundersList,setBattersList]=useState([]);
    async function getbatters() {
      let res=await fetch('http://localhost:3000/bangladesh?name=bangladeshBattersList');
      let data=await res.json();
      setBattersList(data.bangladeshAllRoundersList);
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

export default BangladeshAllRounders

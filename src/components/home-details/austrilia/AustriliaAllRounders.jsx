import React from 'react'
import { useState ,useEffect } from 'react';
import DisplayAllRoundersDetails from '../../display-data/DisplayAllRoundersDetails';
function AustriliaAllRounders() {
  let [battersList,setBattersList]=useState([]);
    async function getbatters() {
      let res=await fetch('http://localhost:3000/austrilia?name=austriliaBattersList');
      let data=await res.json();
      setBattersList(data.austriliaAllRoundersList);
      // console.log();
    }
    useEffect(()=>{
      getbatters();
    },[]);
  return (
    <div>
      <DisplayAllRoundersDetails
        array={battersList}
      ></DisplayAllRoundersDetails>
    </div>
  );
}

export default AustriliaAllRounders

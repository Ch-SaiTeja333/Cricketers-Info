import React, { useEffect, useState } from 'react'
import DisplayBattersDetails from '../../display-data/DisplayBattersDetails';
function AustriliaBatters() {
  let [battersList,setBattersList]=useState([]);
  async function getbatters() {
    let res=await fetch('http://localhost:3000/austrilia?name=austriliaBattersList');
    let data=await res.json();
    setBattersList(data.austriliaBattersList);
    // console.log();
  }
  useEffect(()=>{
    getbatters();
  },[]);
  return (
      <DisplayBattersDetails array={battersList}/>
  );
}

export default AustriliaBatters;

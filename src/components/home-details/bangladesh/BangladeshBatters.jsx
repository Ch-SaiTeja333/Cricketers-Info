import React from 'react'
import { useState ,useEffect } from 'react';
import DisplayBattersDetails from '../../display-data/DisplayBattersDetails';
function BangladeshBatters() {
    let [battersList,setBattersList]=useState([]);
    async function getbatters() {
      let res=await fetch('http://localhost:3000/bangladesh?name=bangladeshBattersList');
      let data=await res.json();
      setBattersList(data.bangladeshBattersList);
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

export default BangladeshBatters
// h
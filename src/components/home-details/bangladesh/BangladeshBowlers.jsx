import React from 'react'
import DisplayBowlersDetails from "../../display-data/DisplayBowlersDetails";
import { useState ,useEffect } from 'react';
function BangladeshBowlers() {
  let [bowlersList,setBattersList]=useState([]);
    async function getbatters() {
      let res=await fetch('http://localhost:3000/bangladesh?name=bangladeshBattersList');
      let data=await res.json();
      setBattersList(data.bangladeshBowlersList);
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

export default BangladeshBowlers

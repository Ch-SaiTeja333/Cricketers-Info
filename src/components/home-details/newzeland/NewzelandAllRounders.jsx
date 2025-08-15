import React from 'react'
import { useState ,useEffect } from 'react';
import DisplayAllRoundersDetails from '../../display-data/DisplayAllRoundersDetails';
function NewzelandAllRounders() {
 let [allRoundersList,setBattersList]=useState([]);
     async function getbatters() {
       let res=await fetch('http://localhost:3000/newzeland?name=newzelandBattersList');
       let data=await res.json();
       setBattersList(data.newzelandAllRoundersList);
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

export default NewzelandAllRounders

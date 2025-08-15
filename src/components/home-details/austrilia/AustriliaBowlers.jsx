import React from "react";
import DisplayBowlersDetails from "../../display-data/DisplayBowlersDetails";
import { useEffect ,useState } from "react";
function AustriliaBowlers() {
    let [battersList,setBattersList]=useState([]);
    async function getbatters() {
      let res=await fetch('http://localhost:3000/austrilia?name=austriliaBowlersList');
      let data=await res.json();
      setBattersList(data.austriliaBowlersList);
      // console.log(data);
    }
    useEffect(()=>{
      getbatters();
    },[]);
  return (
    <div>
      <DisplayBowlersDetails
        array={battersList}
      ></DisplayBowlersDetails>
    </div>
  );
}

export default AustriliaBowlers;

import React from 'react'
import { useState ,useEffect } from "react";
import DisplayAllRoundersDetails from "../../display-data/DisplayAllRoundersDetails";
function SrilankaAllRounders() {
   let [allRoundersList, setBattersList] = useState([]);
  async function getbatters() {
    let res = await fetch(
      "http://localhost:3000/srilanka?name=srilankabatterslist"
    );
    let data = await res.json();
    setBattersList(data.srilankaAllRoundersList);
    // console.log(data);
  }
  useEffect(() => {
    getbatters();
  }, []);
  return (
    <div>
      <DisplayAllRoundersDetails
        array={allRoundersList}
      ></DisplayAllRoundersDetails>
    </div>
  );
}

export default SrilankaAllRounders

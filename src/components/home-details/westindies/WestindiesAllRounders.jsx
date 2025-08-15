import React from "react";
import { useState ,useEffect } from "react";
import DisplayAllRoundersDetails from "../../display-data/DisplayAllRoundersDetails";
function WestindiesAllRounders() {
  let [allRoundersList, setBattersList] = useState([]);
  async function getbatters() {
    let res = await fetch(
      "http://localhost:3000/westindies?name=westindiesbatterslist"
    );
    let data = await res.json();
    setBattersList(data.westindiesAllRounders);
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

export default WestindiesAllRounders;

import React from "react";
import DisplayAllRoundersDetails from "../../display-data/DisplayAllRoundersDetails";
import { useState, useEffect } from "react";
function SouthafricaAllRounders() {
  let [allRoundersList, setBattersList] = useState([]);
  async function getbatters() {
    let res = await fetch(
      "http://localhost:3000/southafrica?name=southafricaBattersList"
    );
    let data = await res.json();
     setBattersList(data.southafricaAllRoundersList);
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

export default SouthafricaAllRounders;

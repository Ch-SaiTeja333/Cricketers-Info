import React from "react";
import { useState ,useEffect } from "react";
import DisplayAllRoundersDetails from "../../display-data/DisplayAllRoundersDetails";
function AfganistanAllRounders() {
  let [allRoundersList, setBattersList] = useState([]);
  async function getbatters() {
    let res = await fetch(
      "http://localhost:3000/afganistan?name=afganistanbatterslist"
    );
    let data = await res.json();
    setBattersList(data.afganistanAllRoundersList);
    // console.log();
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

export default AfganistanAllRounders;

import React from "react";
import { useState, useEffect } from "react";
import DisplayBattersDetails from "../../display-data/DisplayBattersDetails";
function NewzelandBatters() {
  let [allRoundersList, setBattersList] = useState([]);
  async function getbatters() {
    let res = await fetch(
      "http://localhost:3000/newzeland?name=newzelandBattersList"
    );
    let data = await res.json();
    setBattersList(data.newzelandBattersList);
    // console.log();
  }
  useEffect(() => {
    getbatters();
  }, []);
  return (
    <div>
      <DisplayBattersDetails array={allRoundersList}></DisplayBattersDetails>
    </div>
  );
}

export default NewzelandBatters;

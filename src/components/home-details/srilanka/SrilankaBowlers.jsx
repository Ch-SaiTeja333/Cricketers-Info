import React from 'react'
import DisplayBowlersDetails from "../../display-data/DisplayBowlersDetails";
import { useState ,useEffect } from "react";
function SrilankaBowlers() {
  let [bowlersList, setBattersList] = useState([]);
  async function getbatters() {
    let res = await fetch(
      "http://localhost:3000/srilanka?name=srilankabatterslist"
    );
    let data = await res.json();
    setBattersList(data.srilankaBowlersList);
    // console.log(data);
  }
  useEffect(() => {
    getbatters();
  }, []);
  return (
    <div>
      <DisplayBowlersDetails
        array={bowlersList}
      ></DisplayBowlersDetails>
    </div>
  );
}

export default SrilankaBowlers

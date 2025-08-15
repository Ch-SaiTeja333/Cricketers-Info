
import React, { useState, useEffect } from 'react';
import DisplayBowlersDetails from '../../display-data/DisplayBowlersDetails';

function SouthafricaBowlers() {
  const [bowlersList, setBowlersList] = useState([]);

  async function getBowlers() {
    const res = await fetch('http://localhost:3000/southafrica?name=southafricaBattersList');
    const data = await res.json();
    setBowlersList(data.southafricaBowlersList);
  }

  useEffect(() => {
    getBowlers();
  }, []);

  return <DisplayBowlersDetails array={bowlersList} />;
}

export default SouthafricaBowlers;
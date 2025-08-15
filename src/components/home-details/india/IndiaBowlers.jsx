import React, { useEffect, useState } from 'react'
import DisplayBowlersDetails from '../../display-data/DisplayBowlersDetails';

function IndiaBowlers() {
  let [indiaBowlersList,setIndiaBowlersList]=useState([]);
  let [errors,setError]=useState(null);
  async function getApiData() {
    try{
       let res=await fetch("http://localhost:3000/india?name=indiaBowlersList")
       let data=await res.json();
      //  console.log(data);
       setIndiaBowlersList(data[0].indiaBowlersList);
    }
    catch(err) {
      setError(err);
    }
  }
  useEffect(()=>{
    getApiData();
  },[])
  if(errors!==null) {
    return(
      <h1>{errors}</h1>
    )
  }
  return(
    <div>
      <DisplayBowlersDetails array={indiaBowlersList}></DisplayBowlersDetails>
    </div>
  )
}

export default IndiaBowlers

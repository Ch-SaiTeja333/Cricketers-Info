import React, { useState,useEffect } from 'react'
import DisplayAllRoundersDetails from '../../display-data/DisplayAllRoundersDetails';
function IndiaAllRounders() {
  let [indiaAllRounders,setIndiaAllRounders]= useState([]);
  let [error,setError]=useState(null);
  async function getApiData(){
    try{
        let res=await fetch("http://localhost:3000/india?name=indiaAllRoundersList")
        let data=await res.json();
        setIndiaAllRounders(data[0].indiaAllRounders);
    }
    catch(err) {
      setError(err);
    }
  }
  useEffect(()=>{
    getApiData();
  },[]);
  if(error!=null) {
    return(
      <h2>{error}</h2>
    )
  }
  return (
    <div>
      <DisplayAllRoundersDetails
        array={indiaAllRounders}
      ></DisplayAllRoundersDetails>
    </div>
  );
}

export default IndiaAllRounders

import React, { useEffect, useState } from "react";
import DisplayBattersDetails from "../../display-data/DisplayBattersDetails";
function IndiaBatters() {
 const [indiaBattersList, setIndiaBattersList] = useState([]);
 let [error,setError]=useState(null);
  async function apidata(){
    try {
      let res=await fetch("http://localhost:3000/india?name=indiaBattersList");
      let data=await res.json();
      setIndiaBattersList(data[0].indiaBattersList);
      // console.log(data[0].indiaBattersList);
    }
    catch(err) {
      setError(err);
    }
  }
  if(error!=null) {
    return (
      <h2>{error}</h2>
    )
  }
  useEffect(()=>{
    apidata();
  },[]);
  return (
    <DisplayBattersDetails array={indiaBattersList} />
  );
}

export default IndiaBatters;

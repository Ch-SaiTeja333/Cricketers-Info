import React from 'react';
import './AllRounders.css';
function DisplayAllRoundersDetails(props) {
  // console.log(props);
  return (
    <div className="container full-allrounders-cards">
      {props.array.map((ele, idx) => (
        <div className="card card-all-rounders"  key={idx}>
          <img src={ele.image} className="card-img-top imgg-top" />
          
          <div className="card-body">
            <h1 className=" card-title text-center"><i>{ele.name}</i></h1>
            <h2 className=" card-text text-center"><i>{ele.countryName}</i></h2>
            <div className="d-flex justify-content-between">
              <div>
                <p>Age:{ele.age}</p>
                <p>Batting-Style:{ele.battingStyle}</p>
                <p>Bowling:{ele.bowlingStyle}</p>
                <p>Matches:{ele.t20iMatches}</p>
                <p>Centuries:{ele.centuries}</p>
                <p>Five-Wicket-Haul:{ele.fiveWicketsHaul}</p>
              </div>
            <div className="d-flex flex-column justify-content-evenly">
              <p>DOB:{ele.dob}</p>
              <p>SR:{ele.strikeRate}</p>
              <p>Wickets:{ele.t20Wickets}</p>
              <p>Runs:{ele.t20iRuns}</p>
              <p>Half-centuries:{ele.halfCenturies}</p>
              <p>Economy:{ele.economy}</p>
            </div>
          </div>
          
          <p className="text-center"><span className='bg-dark rounded-1 p-1 text-danger fw-bold'>Average:{ele.average}</span></p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DisplayAllRoundersDetails;

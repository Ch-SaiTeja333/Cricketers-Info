import React from 'react';
import './Bowlers.css';
function DisplayBowlersDetails(props) {
  return (
    <div className="container full-bowlers-cards ">
      {props.array.map((ele, idx) => (
        <div key={idx} className="card cards-bowler">
          <img
            src={ele.image}
            className="card-img-top img-top"
          />
          <div className="card-body">
            <h1 className=" card-title text-center"><i>{ele.name}</i></h1>
            <h3 className=" card-text text-center">{ele.countryName}</h3>
            <div className="d-flex justify-content-between">
              <div className="">
                <p>Age:{ele.age}</p>
                <p className=''>Bowling:{ele.bowlingStyle}</p>
                <p>Wickets:{ele.t20Wickets}</p>
                <p>Five-Wickets-Haul:{ele.fiveWicketsHaul}</p>
              </div>
              <div d-flex flex-column justify-content-evenly>
                <p>DOB:{ele.dob}</p>
                <p>SR:{ele.strikeRate}</p>
                <p>Economy:{ele.economy}</p>
                <p>Matches:{ele.t20iMatches}</p>
              </div>
            </div>
          </div>
          <p className="text-center"><span className='bg-dark rounded-1 text-danger p-1 fw-bold '>Average:{ele.average}</span></p>
        </div>
      ))}
    </div>
  );
}
export default DisplayBowlersDetails;

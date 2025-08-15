import './Batters.css';
function DisplayBattersDetails(props) {
  return (
    //  row  row-cols-sm-1 row-cols-md-2 row-cols-xl-3
    <div className="container all-batter-cards">
      {props.array.map((ele, idx) => (
        <div className="card each-card" key={idx}>
          <img
            src={ele.image}
            className="card-img-top image-top"
            
          />
          <div className="card-body">
            {/* <p>{idx+1}</p> */}
            <h1 className="card-title text-center"><i>{ele.name}</i></h1>
            <h2 className="card-text text-center">
              {ele.countryName}
            </h2>
            <div className="d-flex justify-content-between">
              <div className="">
                <p>Age:{ele.age}</p>
                <p>Batting:{ele.battingStyle}</p>
                <p>Runs:{ele.t20iRuns}</p>
                <p>Centuries:{ele.centuries}</p>
              </div>
              <div className="">
                <p>DOB:{ele.dob}</p>
                <p>SR:{ele.strikeRate}</p>
                <p>Half-Centuries:{ele.halfCenturies}</p>
                <p>Matches:{ele.t20iMatches}</p>
              </div>
            </div>
            <p className="text-center"><span className='bg-dark rounded-1 text-danger p-1 fw-bold '>Average:{ele.average}</span></p>
          </div>
        </div>
      ))}
    </div>
  );
}
export default DisplayBattersDetails;

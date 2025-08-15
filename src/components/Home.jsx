import React, { useState, useEffect } from "react";
import { Link, Outlet } from "react-router-dom";
import India from "./home-details/india/India";
import { Button } from "bootstrap";
function Home() {
  return (
    <div className="row w-100 ps-3 border border-success d-flex">
      <MyComponent></MyComponent>
      <div className="col-10">
        <Outlet></Outlet>
      </div>
    </div>
  );
}

export default Home;

function MyComponent() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 650);
  const [isAsideBar, setIsAsideBar] = useState(window.innerWidth > 650);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 650;
      setIsMobile(mobile);
      setIsAsideBar(!mobile); // Auto-hide sidebar on mobile
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    setIsAsideBar((prev) => !prev);
  };

  return (
    <div className="col-2">
      {isMobile && (
        <button onClick={toggleSidebar}>
          {isAsideBar ? "X" : <i className="fa-solid fa-bars"></i>}
        </button>
      )}
      {isAsideBar && (
        <div
          className={`text-center rounded-2 outlay ${
            isMobile ? "position-absolute top-20 start-0 " : ""
          }`}
        >
          <ul className="list-unstyled teams w-100 d-flex flex-column justify-content-evenly ">
            <li>
              <Link to="india">INDIA</Link>
            </li>
            <li>
              <Link to="austrilia">AUSTRILIA</Link>
            </li>
            <li>
              <Link to="england">ENGLAND</Link>
            </li>
            <li>
              <Link to="afganistan">AFGANISTAN</Link>
            </li>
            <li>
              <Link to="bangladesh">BANGLADESH</Link>
            </li>
            <li>
              <Link to="newzeland">NEWZELAND</Link>
            </li>
            <li>
              <Link to="pakistan">PAKISTAN</Link>
            </li>
            <li>
              <Link to="southafrica">SOUTHAFRICA</Link>
            </li>
            <li>
              <Link to="srilanka">SRILANKA</Link>
            </li>
            <li>
              <Link to="westindies">WESTINDIES</Link>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

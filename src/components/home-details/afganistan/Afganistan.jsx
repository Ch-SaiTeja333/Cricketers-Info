import React from 'react'
import {Outlet,Link} from 'react-router-dom';
function Afganistan() {
  return (
    <div className='container pt-3'>
      <ul className='text-info d-flex justify-content-evenly list-unstyled india'>
        <li>
          <Link  to="afganistanbatters">AFGANISTAN-BATTERS</Link>
        </li>
         <li>
          <Link  to="afganistanbowlers">AFGANISTAN-BOWLERS</Link>
        </li>
         <li>
          <Link  to="afganistanallrounders">AFGANISTAN-ALL-ROUNDERS</Link>
        </li>
      </ul>
      <Outlet></Outlet>
    </div>
  )
}

export default Afganistan

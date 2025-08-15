import React from 'react'
import {Outlet,Link} from 'react-router-dom'
function Southafrica() {
  return (
   <div className='container pt-3'>
      <ul className='text-light d-flex justify-content-evenly list-unstyled india'>
        <li>
          <Link  to="southafricabatters">SOUTH-AFRICA-BATTERS</Link>
        </li>
         <li>
          <Link to="southafricabowlers">SOUTH-AFRICA-BOWLERS</Link>
        </li>
         <li>
          <Link to="southafricaallrounders">SOUTH-AFRICA-ALL-ROUNDERS</Link>
        </li>
      </ul>
      <Outlet></Outlet>
    </div>
  )
}

export default Southafrica

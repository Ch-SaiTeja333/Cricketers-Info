import React from 'react'
import {Outlet,Link} from 'react-router-dom'
function Bangladesh() {
  return (
    <div className='container pt-3'>
      <ul className='text-light d-flex justify-content-evenly list-unstyled india'>
        <li>
          <Link  to="bangladeshbatters">BANGLADESH-BATTERS</Link>
        </li>
         <li>
          <Link to="bangladeshbowlers">BANGLADESH-BOWLERS</Link>
        </li>
         <li>
          <Link  to="bangladeshallrounders">BANGLADESH-ALL-ROUNDERS</Link>
        </li>
      </ul>
      <Outlet></Outlet>
    </div>
  )
}

export default Bangladesh

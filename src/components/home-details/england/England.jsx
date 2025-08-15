import React from 'react'
import {Outlet,Link} from 'react-router-dom'
function England() {
  return (
      <div className='container pt-3'>
      <ul className='text-light d-flex justify-content-evenly list-unstyled india'>
        <li>
          <Link to="englandbatters">ENGLAND-BATTERS</Link>
        </li>
         <li>
          <Link to="englandbowlers">ENGLAND-BOWLERS</Link>
        </li>
         <li>
          <Link  to="englandallrounders">ENGLAND-ALL-ROUNDERS</Link>
        </li>
      </ul>
      <Outlet></Outlet>
    </div>
  )
}

export default England

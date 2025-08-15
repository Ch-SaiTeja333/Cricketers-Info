import React from 'react'
import {Outlet,Link} from 'react-router-dom'
function Newzeland() {
  return (
   <div className='container pt-3'>
      <ul className='text-light d-flex justify-content-evenly list-unstyled india'>
        <li>
          <Link to="newzelandbatters">NEWZELAND-BATTERS</Link>
        </li>
         <li>
          <Link  to="newzelandbowlers">NEWZELAND-BOWLERS</Link>
        </li>
         <li>
          <Link  to="newzelandallrounders">NEWZELAND-ALL-ROUNDERS</Link>
        </li>
      </ul>
      <Outlet></Outlet>
    </div>
  )
}

export default Newzeland
